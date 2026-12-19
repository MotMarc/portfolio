import { useLayoutEffect, useState } from "react";
import { isMotionReduced, subscribeToMotion } from "../motionPreference";

export const chapters = [
  { id: "work", label: "Selected work", number: "01" },
  { id: "about", label: "About", number: "02" },
  { id: "education", label: "Education", number: "03" },
  { id: "skills", label: "Skills", number: "04" },
  { id: "contact", label: "Contact", number: "05" },
];

const clamp = (value: number) => Math.max(0, Math.min(1, value));

// Layout coordinates exclude the transforms applied below. Measuring animated
// bounding boxes would feed the animation back into its own progress.
function layoutTop(element: HTMLElement): number {
  let top = 0;
  let parent: HTMLElement | null = element;
  while (parent) {
    top += parent.offsetTop;
    parent = parent.offsetParent as HTMLElement | null;
  }
  return top;
}

export default function usePageMotion() {
  const [activeChapter, setActiveChapter] = useState("top");

  useLayoutEffect(() => {
    const root = document.documentElement;
    const reduced = { matches: isMotionReduced() };
    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const hero = document.querySelector<HTMLElement>(".identity-hero");
    const stage = document.querySelector<HTMLElement>(".hero-sticky-stage");
    const header = document.querySelector<HTMLElement>(".site-header");
    const main = document.querySelector("main");
    let frame = 0;
    let measureNeeded = true;
    let disposed = false;
    let currentChapter = "top";
    let heroHold = 0;
    let availableScroll = 0;
    let sectionMetrics: { element: HTMLElement; top: number; height: number }[] = [];
    let revealMetrics: { element: HTMLElement; top: number }[] = [];

    const measure = () => {
      const headerHeight = header?.offsetHeight ?? 84;
      root.style.setProperty("--header-height", `${headerHeight}px`);
      const stageHeight = stage?.offsetHeight ?? 0;
      // Pin only when the complete introduction fits. Short windows and phones
      // retain normal flow, with the same continuous section reveals.
      const pin = !reduced.matches && innerWidth > 800 && innerHeight >= 660 &&
        stageHeight > 0 && stageHeight <= innerHeight - headerHeight + 2;
      heroHold = pin ? Math.round(innerHeight * 0.95) : 0;
      root.style.setProperty("--hero-stage-height", `${stageHeight}px`);
      root.style.setProperty("--hero-hold", `${heroHold}px`);
      root.classList.toggle("hero-pinned", pin);
      sectionMetrics = sections.map((element) => ({
        element,
        top: layoutTop(element),
        height: element.offsetHeight,
      }));
      revealMetrics = reveals.map((element) => {
        const sticky = element.closest<HTMLElement>(".skills-intro");
        // Use the grid's original position for the sticky skills title.
        const top = sticky && getComputedStyle(sticky).position === "sticky"
          ? layoutTop(sticky.parentElement!) + element.offsetTop
          : layoutTop(element);
        return { element, top };
      });
      availableScroll = Math.max(0, root.scrollHeight - innerHeight);
      measureNeeded = false;
    };

    const update = () => {
      if (disposed) return;
      frame = 0;
      if (measureNeeded) measure();
      const y = Math.max(0, window.scrollY);
      const viewport = innerHeight;
      root.style.setProperty("--page-progress", String(availableScroll ? clamp(y / availableScroll) : 0));
      const heroProgress = reduced.matches ? 0 : clamp(y / (heroHold || Math.max(500, (hero?.offsetHeight ?? 800) * 0.85)));
      root.style.setProperty("--hero-progress", heroProgress.toFixed(4));
      root.dataset.scrolled = y > 30 ? "true" : "false";

      let nextChapter = "top";
      for (const { element, top, height } of sectionMetrics) {
        const entryDistance = Math.max(1, Math.min(viewport * 0.78, availableScroll - (top - viewport) - 24));
        const entry = reduced.matches ? 1 : clamp((y + viewport - top) / entryDistance);
        const progress = reduced.matches ? 0.5 : clamp((y + viewport - top) / (viewport + height));
        element.style.setProperty("--section-entry", entry.toFixed(4));
        element.style.setProperty("--section-progress", progress.toFixed(4));
        if (top - y <= viewport * 0.42) nextChapter = element.id;
      }
      for (const { element, top } of revealMetrics) {
        // No entrance timer: backwards scrolling retraces the same timeline.
        const start = top - viewport * 0.96;
        // The final section must settle before the page runs out of scroll.
        const distance = Math.max(1, Math.min(380, viewport * 0.42, availableScroll - start - 32));
        const progress = reduced.matches || availableScroll === 0 || element.contains(document.activeElement)
          ? 1
          : clamp((y - start) / distance);
        element.style.setProperty("--reveal-progress", progress.toFixed(4));
      }
      if (availableScroll > 0 && y >= availableScroll - 2) nextChapter = "contact";
      if (nextChapter !== currentChapter) {
        currentChapter = nextChapter;
        root.dataset.chapter = nextChapter;
        setActiveChapter(nextChapter);
      }
    };

    const schedule = () => {
      if (!disposed && !frame) frame = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measureNeeded = true;
      schedule();
    };
    const configureMotion = () => {
      reduced.matches = isMotionReduced();
      root.classList.toggle("motion-enabled", !reduced.matches);
      reveals.forEach((element) => element.classList.add("reveal-ready", "is-visible"));
      remeasure();
    };
    const resizeObserver = new ResizeObserver(remeasure);
    if (main) resizeObserver.observe(main);
    if (stage) resizeObserver.observe(stage);
    sections.forEach((section) => resizeObserver.observe(section));
    configureMotion();
    cancelAnimationFrame(frame);
    update();
    document.fonts.ready.then(() => { if (!disposed) remeasure(); });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", remeasure);
    document.addEventListener("focusin", schedule);
    document.addEventListener("focusout", schedule);
    const unsubscribeMotion = subscribeToMotion(configureMotion);
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", remeasure);
      document.removeEventListener("focusin", schedule);
      document.removeEventListener("focusout", schedule);
      unsubscribeMotion();
      root.classList.remove("motion-enabled", "hero-pinned");
    };
  }, []);

  return activeChapter;
}
