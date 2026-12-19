import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { isMotionReduced, subscribeToMotion } from "../motionPreference";
import { projects } from "../projects";
import type { OpenProject } from "../hooks/useProjectNavigation";

const sphereRadius = 34;

export default function OrbitalSphere({ selectedProject, onOpenProject }: {
  selectedProject: number;
  onOpenProject: OpenProject;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const activeIndex = previewIndex ?? selectedProject;
  const activeProject = projects[activeIndex];
  const activeX = 50 + activeProject.map.x * sphereRadius;
  const activeY = 50 - activeProject.map.y * sphereRadius;

  useEffect(() => {
    const canvas = canvasRef.current;
    const plot = plotRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !plot) return;
    const reduced = { matches: isMotionReduced() };
    let width = 0,
      height = 0,
      frame = 0,
      lastTime = 0,
      angle = 0.35;
    let visible = true,
      pointerX = 0,
      pointerY = 0,
      tiltX = 0,
      tiltY = 0;
    let progress = 0;
    let color = getComputedStyle(canvas).color;

    const draw = (time: number) => {
      const delta = lastTime ? Math.min(time - lastTime, 40) : 16;
      lastTime = time;
      const easing = reduced.matches ? 1 : 1 - Math.exp(-delta * 0.012);
      if (!reduced.matches) angle += delta * 0.00007;
      tiltX += ((reduced.matches ? 0 : pointerX) - tiltX) * easing;
      tiltY += ((reduced.matches ? 0 : pointerY) - tiltY) * easing;
      const scrollTarget = Number(document.documentElement.style.getPropertyValue("--hero-progress")) || 0;
      progress += ((reduced.matches ? 0 : scrollTarget) - progress) * easing;

      const radius = Math.min(width, height) * sphereRadius / 100;
      const cx = width / 2,
        cy = height / 2;
      const azimuth = angle + tiltX * 0.42 + progress * 0.95;
      const elevation = 0.32 + tiltY * 0.3 + progress * 0.22;
      const morph = progress;
      context.clearRect(0, 0, width, height);
      context.strokeStyle = color;
      context.lineWidth = 1;

      const project = (t: number, ring: number) => {
        const orientation = (ring * Math.PI) / 8;
        const twist = ring * 0.81;
        const baseX = Math.cos(t),
          baseY = Math.sin(t) * Math.cos(orientation);
        const x = baseX * Math.cos(twist) - baseY * Math.sin(twist);
        const y = baseX * Math.sin(twist) + baseY * Math.cos(twist);
        const z = Math.sin(t) * Math.sin(orientation);
        const rx = x * Math.cos(azimuth) + z * Math.sin(azimuth);
        const rz = -x * Math.sin(azimuth) + z * Math.cos(azimuth);
        const ry = y * Math.cos(elevation) - rz * Math.sin(elevation);
        const ribbonX = Math.cos(t) * 1.06;
        const ribbonY =
          Math.sin(t * 2 + ring * 0.18) * 0.35 + (ring - 3.5) * 0.075;
        return [
          cx + (rx * (1 - morph) + ribbonX * morph) * radius,
          cy + (ry * (1 - morph) + ribbonY * morph) * radius,
        ];
      };

      for (let ring = 0; ring < 8; ring++) {
        context.globalAlpha = ring % 3 === 0 ? 0.2 : 0.55;
        context.setLineDash(ring === 2 ? [2, 5] : []);
        context.beginPath();
        for (let step = 0; step <= 160; step++) {
          const [x, y] = project((step / 160) * Math.PI * 2, ring);
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.stroke();
      }
      context.setLineDash([]);
      context.globalAlpha = 1;
      if (!reduced.matches && visible && !document.hidden)
        frame = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      lastTime = 0;
      if (visible && !document.hidden) frame = requestAnimationFrame(draw);
    };
    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(Math.max(devicePixelRatio || 1, 2), 3);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    };
    const pointerMove = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === "touch") return;
      const bounds = plot.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
      pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
    };
    const pointerLeave = () => {
      pointerX = pointerY = 0;
    };
    const resizeObserver = new ResizeObserver(resize);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const themeObserver = new MutationObserver(() => {
      color = getComputedStyle(canvas).color;
      restart();
    });
    resizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    plot.addEventListener("pointermove", pointerMove, { passive: true });
    plot.addEventListener("pointerleave", pointerLeave);
    document.addEventListener("visibilitychange", restart);
    const unsubscribeMotion = subscribeToMotion(() => {
      reduced.matches = isMotionReduced();
      restart();
    });
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      themeObserver.disconnect();
      plot.removeEventListener("pointermove", pointerMove);
      plot.removeEventListener("pointerleave", pointerLeave);
      document.removeEventListener("visibilitychange", restart);
      unsubscribeMotion();
    };
  }, []);

  return (
    <nav
      className="hero-orbit hero-enter"
      aria-label="Project map"
      aria-describedby="project-map-description"
      onPointerLeave={(event) => {
        if (!event.currentTarget.contains(document.activeElement)) setPreviewIndex(null);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPreviewIndex(null);
      }}
    >
      <p id="project-map-description" className="visually-hidden">
        Ten projects positioned by their focus. The horizontal axis runs from
        software engineering to AI and automation; the vertical axis runs from
        product and experience to cybersecurity. Each point opens its project.
      </p>
      <div className="orbital-plot" ref={plotRef}>
        <svg className="orbital-axes" viewBox="0 0 100 100" aria-hidden="true">
          <path className="orbital-axis-line" d="M5 50H95 M50 5V95" />
          <path className="orbital-axis-ends" d="M4 50H6 M5 49V51 M94 50H96 M95 49V51 M49 5H51 M50 4V6 M49 95H51 M50 94V96" />
          <path className="orbital-projection" d={`M50 ${activeY}H${activeX}V50`} />
        </svg>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="orbital-axis-label axis-top mono" aria-hidden="true">Cybersecurity</div>
        <div className="orbital-axis-label axis-bottom mono" aria-hidden="true">Product & experience</div>
        <div className="orbital-axis-label axis-left mono" aria-hidden="true">Software<br />engineering</div>
        <div className="orbital-axis-label axis-right mono" aria-hidden="true">AI &<br />automation</div>
        <ol className="orbital-points">
          {projects.map((project, index) => (
            <li key={project.id} style={{ left: `${50 + project.map.x * sphereRadius}%`, top: `${50 - project.map.y * sphereRadius}%` }}>
              <a
                className={`orbital-point${activeIndex === index ? " is-active" : ""}`}
                href={`#project-panel-${project.id}`}
                aria-label={`Open project ${String(index + 1).padStart(2, "0")}: ${project.title}. ${project.category}.`}
                onPointerEnter={(event) => { if (event.pointerType !== "touch") setPreviewIndex(index); }}
                onFocus={() => setPreviewIndex(index)}
                onClick={(event) => onOpenProject(event, index)}
              >
                <span className="orbital-point-dot" aria-hidden="true" />
                <span className="orbital-point-number mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <a className="orbital-readout" href={`#project-panel-${activeProject.id}`} onClick={(event) => onOpenProject(event, activeIndex)}>
        <span className="orbital-readout-copy" key={activeProject.id}>
          <span className="orbital-readout-title"><span className="mono">{String(activeIndex + 1).padStart(2, "0")} /</span> {activeProject.title}</span>
          <span className="orbital-readout-category">{activeProject.category}</span>
        </span>
        <ArrowUpRight size={24} strokeWidth={1.4} aria-hidden="true" />
      </a>
    </nav>
  );
}
