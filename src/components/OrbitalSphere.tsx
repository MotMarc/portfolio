import { useEffect, useRef } from "react";
import { isMotionReduced, subscribeToMotion } from "../motionPreference";

export default function OrbitalSphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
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
    let copper = getComputedStyle(document.documentElement)
      .getPropertyValue("--copper")
      .trim();

    const draw = (time: number) => {
      const delta = lastTime ? Math.min(time - lastTime, 40) : 16;
      lastTime = time;
      const easing = reduced.matches ? 1 : 1 - Math.exp(-delta * 0.012);
      if (!reduced.matches) angle += delta * 0.00007;
      tiltX += ((reduced.matches ? 0 : pointerX) - tiltX) * easing;
      tiltY += ((reduced.matches ? 0 : pointerY) - tiltY) * easing;
      const scrollTarget = Number(document.documentElement.style.getPropertyValue("--hero-progress")) || 0;
      progress += ((reduced.matches ? 0 : scrollTarget) - progress) * easing;

      const radius = Math.min(width, height) * 0.39;
      const cx = width / 2,
        cy = height / 2;
      const azimuth = angle + tiltX * 0.42 + progress * 0.95;
      const elevation = 0.32 + tiltY * 0.3 + progress * 0.22;
      const morph = progress;
      context.clearRect(0, 0, width, height);
      context.strokeStyle = color;
      context.lineWidth = 1;
      context.globalAlpha = 0.22;
      context.setLineDash([2, 6]);
      context.beginPath();
      context.moveTo(cx - radius * 1.16, cy);
      context.lineTo(cx + radius * 1.16, cy);
      context.moveTo(cx, cy - radius * 1.16);
      context.lineTo(cx, cy + radius * 1.16);
      context.stroke();
      context.setLineDash([]);
      context.globalAlpha = 0.55;
      for (const [x, y] of [
        [cx - radius * 1.16, cy],
        [cx + radius * 1.16, cy],
        [cx, cy - radius * 1.16],
        [cx, cy + radius * 1.16],
      ]) {
        context.beginPath();
        context.moveTo(x - 5, y);
        context.lineTo(x + 5, y);
        context.moveTo(x, y - 5);
        context.lineTo(x, y + 5);
        context.stroke();
      }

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
        context.globalAlpha = ring % 3 === 0 ? 0.34 : 0.8;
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
      context.fillStyle = copper;
      [1, 4, 6].forEach((ring, index) => {
        const [x, y] = project(index * 2.1 + angle * 0.5, ring);
        context.beginPath();
        context.arc(x, y, Math.max(2.5, width / 120), 0, Math.PI * 2);
        context.fill();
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
      const ratio = Math.min(Math.max(devicePixelRatio || 1, 2), 3);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      restart();
    };
    const pointerMove = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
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
      copper = getComputedStyle(document.documentElement)
        .getPropertyValue("--copper")
        .trim();
      restart();
    });
    resizeObserver.observe(canvas);
    viewObserver.observe(canvas);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    canvas.addEventListener("pointermove", pointerMove, { passive: true });
    canvas.addEventListener("pointerleave", pointerLeave);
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
      canvas.removeEventListener("pointermove", pointerMove);
      canvas.removeEventListener("pointerleave", pointerLeave);
      document.removeEventListener("visibilitychange", restart);
      unsubscribeMotion();
    };
  }, []);

  return (
    <div className="hero-orbit hero-enter" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
