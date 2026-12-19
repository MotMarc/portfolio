import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { projects } from "../projects";
import { isMotionReduced } from "../motionPreference";

const projectHash = (index: number) => `#project-panel-${projects[index].id}`;
const projectFromHash = () => projects.findIndex((_, index) => projectHash(index) === window.location.hash);

export default function useProjectNavigation() {
  const [navigation, setNavigation] = useState(() => {
    const index = projectFromHash();
    return { selected: Math.max(0, index), request: index < 0 ? 0 : 1, smooth: false };
  });
  const handledRequest = useRef(0);

  useEffect(() => {
    const onHashChange = () => {
      const index = projectFromHash();
      if (index < 0) return;
      setNavigation((current) => ({ selected: index, request: current.request + 1, smooth: false }));
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useLayoutEffect(() => {
    if (navigation.request === handledRequest.current) return;
    const frame = requestAnimationFrame(() => {
      handledRequest.current = navigation.request;
      const panel = document.getElementById(`project-panel-${projects[navigation.selected].id}`);
      // Focus announces the selected project and restores its scroll-reveal layer.
      panel?.focus({ preventScroll: true });
      const destination = window.matchMedia("(max-width: 650px)").matches
        ? document.querySelector(".work-heading-row")
        : document.querySelector(".work-browser");
      destination?.scrollIntoView({
        behavior: navigation.smooth && !isMotionReduced() ? "smooth" : "instant",
        block: "start",
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [navigation]);

  function openProject(event: MouseEvent<HTMLAnchorElement>, index: number) {
    // Preserve native new-tab, new-window and copy-link behaviour.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.hash !== projectHash(index)) {
      window.history.pushState(null, "", projectHash(index));
    }
    setNavigation((current) => ({ selected: index, request: current.request + 1, smooth: true }));
  }

  function selectProject(index: number) {
    setNavigation((current) => ({ ...current, selected: index }));
    window.history.replaceState(null, "", projectHash(index));
  }

  return { selected: navigation.selected, navigationRequest: navigation.request, openProject, selectProject };
}

export type OpenProject = ReturnType<typeof useProjectNavigation>["openProject"];
