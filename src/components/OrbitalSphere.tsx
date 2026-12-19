import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { isMotionReduced, subscribeToMotion } from "../motionPreference";
import { projects } from "../projects";
import type { OpenProject } from "../hooks/useProjectNavigation";
import { anchorProject, initialOrbitPose, projectOrbit } from "../orbitalGeometry";

const sphereRadius = 34;
const projectAnchors = projects.map(({ map }) => anchorProject(map.x, map.y));

export default function OrbitalSphere({ selectedProject, onOpenProject }: {
  selectedProject: number;
  onOpenProject: OpenProject;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const pointRefs = useRef<(HTMLLIElement | null)[]>([]);
  const projectionRef = useRef<SVGPathElement>(null);
  const activeIndexRef = useRef(selectedProject);
  const holdMotionRef = useRef(false);
  const redrawRef = useRef<(() => void) | null>(null);
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const activeIndex = previewIndex ?? selectedProject;
  const activeProject = projects[activeIndex];

  function projectAtPointer(clientX: number, clientY: number, fallback: number) {
    let nearest = fallback;
    let distance = Infinity;
    pointRefs.current.forEach((element, index) => {
      if (!element) return;
      const bounds = element.getBoundingClientRect();
      const candidate = (clientX - bounds.left - bounds.width / 2) ** 2 +
        (clientY - bounds.top - bounds.height / 2) ** 2;
      if (candidate < distance) {
        nearest = index;
        distance = candidate;
      }
    });
    return nearest;
  }

  useLayoutEffect(() => {
    activeIndexRef.current = activeIndex;
    redrawRef.current?.();
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const plot = plotRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !plot) return;
    const reduced = { matches: isMotionReduced() };
    let width = 0,
      height = 0,
      plotSize = 0,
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
      const held = holdMotionRef.current;
      if (!reduced.matches && !held) angle += delta * 0.00007;
      if (!held || reduced.matches) {
        tiltX += ((reduced.matches ? 0 : pointerX) - tiltX) * easing;
        tiltY += ((reduced.matches ? 0 : pointerY) - tiltY) * easing;
      }
      const scrollTarget = Number(document.documentElement.style.getPropertyValue("--hero-progress")) || 0;
      progress += ((reduced.matches ? 0 : scrollTarget) - progress) * easing;

      const radius = plotSize * sphereRadius / 100;
      const cx = width / 2,
        cy = height / 2;
      const desktop = window.innerWidth > 800;
      const pose = {
        azimuth: angle + tiltX * 0.42 + progress * 0.95,
        elevation: 0.32 + tiltY * 0.3 + progress * 0.22,
        morph: progress,
        rotation: progress * (desktop ? -42 : -38) * Math.PI / 180,
        scale: 1 + progress * (desktop ? 0.48 : 0.16),
      };
      context.clearRect(0, 0, width, height);
      context.strokeStyle = color;
      context.lineWidth = 1;

      for (let ring = 0; ring < 8; ring++) {
        context.globalAlpha = ring % 3 === 0 ? 0.2 : 0.55;
        context.setLineDash(ring === 2 ? [2, 5] : []);
        context.beginPath();
        for (let step = 0; step <= 160; step++) {
          const point = projectOrbit({ angle: step / 160 * Math.PI * 2, ring }, pose);
          if (step === 0) context.moveTo(cx + point.x * radius, cy + point.y * radius);
          else context.lineTo(cx + point.x * radius, cy + point.y * radius);
        }
        context.stroke();
      }
      context.setLineDash([]);
      context.globalAlpha = 1;
      projectAnchors.forEach((anchor, index) => {
        const point = projectOrbit(anchor, pose);
        const x = 50 + point.x * sphereRadius;
        const y = 50 + point.y * sphereRadius;
        const element = pointRefs.current[index];
        if (element) {
          element.style.left = `${x}%`;
          element.style.top = `${y}%`;
          element.style.setProperty("--point-layer", String(2 + Math.round((point.depth + 1) * 3)));
        }
        if (index === activeIndexRef.current) {
          projectionRef.current?.setAttribute("d", `M50 ${y}H${x}V50`);
        }
      });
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
      plotSize = Math.min(plot.clientWidth, plot.clientHeight);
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
    redrawRef.current = restart;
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
      if (reduced.matches) {
        angle = initialOrbitPose.azimuth;
        tiltX = tiltY = progress = 0;
      }
      restart();
    });
    return () => {
      cancelAnimationFrame(frame);
      redrawRef.current = null;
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
        if (!event.currentTarget.contains(document.activeElement)) {
          setPreviewIndex(null);
          holdMotionRef.current = false;
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setPreviewIndex(null);
          holdMotionRef.current = false;
        }
      }}
    >
      <p id="project-map-description" className="visually-hidden">
        {projects.length} projects attached to the rotating sphere. Their initial positions
        reflect their focus. The horizontal axis runs from
        software engineering to AI and automation; the vertical axis runs from
        product and experience to cybersecurity. Each point opens its project.
      </p>
      <div
        className="orbital-plot"
        ref={plotRef}
        onPointerMove={(event) => {
          if (event.pointerType !== "touch" && (event.target as Element).closest(".orbital-point")) {
            setPreviewIndex(projectAtPointer(event.clientX, event.clientY, activeIndex));
            holdMotionRef.current = true;
          }
        }}
      >
        <svg className="orbital-axes" viewBox="0 0 100 100" aria-hidden="true">
          <path className="orbital-axis-line" d="M5 50H95 M50 5V95" />
          <path className="orbital-axis-ends" d="M4 50H6 M5 49V51 M94 50H96 M95 49V51 M49 5H51 M50 4V6 M49 95H51 M50 94V96" />
          <path ref={projectionRef} className="orbital-projection" />
        </svg>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="orbital-axis-label axis-top mono" aria-hidden="true">Cybersecurity</div>
        <div className="orbital-axis-label axis-bottom mono" aria-hidden="true">Product & experience</div>
        <div className="orbital-axis-label axis-left mono" aria-hidden="true">Software<br />engineering</div>
        <div className="orbital-axis-label axis-right mono" aria-hidden="true">AI &<br />automation</div>
        <ol className="orbital-points">
          {projects.map((project, index) => {
            const initialPoint = projectOrbit(projectAnchors[index], initialOrbitPose);
            return (
              <li
                key={project.id}
                ref={(element) => { pointRefs.current[index] = element; }}
                style={{ left: `${50 + initialPoint.x * sphereRadius}%`, top: `${50 + initialPoint.y * sphereRadius}%` }}
              >
                <a
                  className={`orbital-point${activeIndex === index ? " is-active" : ""}`}
                  href={`#project-panel-${project.id}`}
                  aria-label={`Open project ${String(index + 1).padStart(2, "0")}: ${project.title}. ${project.category}.${project.status ? ` ${project.status}.` : ""}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType !== "touch") {
                      setPreviewIndex(projectAtPointer(event.clientX, event.clientY, index));
                      holdMotionRef.current = true;
                    }
                  }}
                  onPointerLeave={(event) => {
                    if (!event.currentTarget.contains(document.activeElement)) holdMotionRef.current = false;
                  }}
                  onPointerDown={(event) => {
                    holdMotionRef.current = true;
                    setPreviewIndex(projectAtPointer(event.clientX, event.clientY, index));
                  }}
                  onPointerCancel={() => { holdMotionRef.current = false; }}
                  onFocus={() => {
                    setPreviewIndex(index);
                    holdMotionRef.current = true;
                  }}
                  onClick={(event) => {
                    // Touch targets may overlap as the sphere turns. Resolve the
                    // nearest visible marker; keyboard activation keeps link identity.
                    const target = event.detail === 0
                      ? index
                      : projectAtPointer(event.clientX, event.clientY, index);
                    onOpenProject(event, target);
                  }}
                >
                  <span className="orbital-point-dot" aria-hidden="true" />
                  <span className="orbital-point-number mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                </a>
              </li>
            );
          })}
        </ol>
      </div>
      <a className="orbital-readout" href={`#project-panel-${activeProject.id}`} onClick={(event) => onOpenProject(event, activeIndex)}>
        <span className="orbital-readout-copy" key={activeProject.id}>
          <span className="orbital-readout-title"><span className="mono">{String(activeIndex + 1).padStart(2, "0")} /</span> {activeProject.title}</span>
          <span className="orbital-readout-category">
            {activeProject.category}
            {activeProject.status && <span className="project-status"> · {activeProject.status}</span>}
          </span>
        </span>
        <ArrowUpRight size={24} strokeWidth={1.4} aria-hidden="true" />
      </a>
    </nav>
  );
}
