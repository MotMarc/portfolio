export interface OrbitAnchor {
  ring: number;
  angle: number;
}

export interface OrbitPose {
  azimuth: number;
  elevation: number;
  morph: number;
  rotation: number;
  scale: number;
}

export const initialOrbitPose: OrbitPose = {
  azimuth: 0.35,
  elevation: 0.32,
  morph: 0,
  rotation: 0,
  scale: 1,
};

// Canvas vertices and accessible project links use this exact projection.
export function projectOrbit({ angle: t, ring }: OrbitAnchor, pose: OrbitPose) {
  const orientation = ring * Math.PI / 8;
  const twist = ring * 0.81;
  const baseX = Math.cos(t);
  const baseY = Math.sin(t) * Math.cos(orientation);
  const x = baseX * Math.cos(twist) - baseY * Math.sin(twist);
  const y = baseX * Math.sin(twist) + baseY * Math.cos(twist);
  const z = Math.sin(t) * Math.sin(orientation);
  const rx = x * Math.cos(pose.azimuth) + z * Math.sin(pose.azimuth);
  const rz = -x * Math.sin(pose.azimuth) + z * Math.cos(pose.azimuth);
  const ry = y * Math.cos(pose.elevation) - rz * Math.sin(pose.elevation);
  const depth = y * Math.sin(pose.elevation) + rz * Math.cos(pose.elevation);
  const ribbonX = Math.cos(t) * 1.06;
  const ribbonY = Math.sin(t * 2 + ring * 0.18) * 0.35 + (ring - 3.5) * 0.075;
  const mx = rx * (1 - pose.morph) + ribbonX * pose.morph;
  const my = ry * (1 - pose.morph) + ribbonY * pose.morph;
  return {
    x: (mx * Math.cos(pose.rotation) - my * Math.sin(pose.rotation)) * pose.scale,
    y: (mx * Math.sin(pose.rotation) + my * Math.cos(pose.rotation)) * pose.scale,
    depth,
  };
}

// Attach each project's editorial map position to the nearest wireframe curve.
// The resulting ring/angle is permanent; it never gets re-snapped during motion.
export function anchorProject(x: number, y: number): OrbitAnchor {
  let nearest = { ring: 0, angle: 0 };
  let distance = Infinity;
  for (let ring = 0; ring < 8; ring++) {
    for (let step = 0; step < 720; step++) {
      const anchor = { ring, angle: step / 720 * Math.PI * 2 };
      const point = projectOrbit(anchor, initialOrbitPose);
      const candidate = (point.x - x) ** 2 + (point.y + y) ** 2;
      if (candidate < distance) {
        nearest = anchor;
        distance = candidate;
      }
    }
  }
  return nearest;
}
