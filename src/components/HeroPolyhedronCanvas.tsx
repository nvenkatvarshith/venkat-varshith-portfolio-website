import { useEffect, useRef } from 'react';

type Vec3 = [number, number, number];

// True regular icosahedron vertices using the golden ratio
const PHI = (1 + Math.sqrt(5)) / 2;

const RAW_ICO_VERTS: Vec3[] = [
  [-1, PHI, 0],
  [1, PHI, 0],
  [-1, -PHI, 0],
  [1, -PHI, 0],
  [0, -1, PHI],
  [0, 1, PHI],
  [0, -1, -PHI],
  [0, 1, -PHI],
  [PHI, 0, -1],
  [PHI, 0, 1],
  [-PHI, 0, -1],
  [-PHI, 0, 1],
];

// Normalize vertices to unit sphere
const ICO_VERTS: Vec3[] = RAW_ICO_VERTS.map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

// All 30 icosahedron edges (pairs with exact edge distance ~1.0515 on unit sphere)
const ICO_EDGES: [number, number][] = [];
for (let i = 0; i < ICO_VERTS.length; i++) {
  for (let j = i + 1; j < ICO_VERTS.length; j++) {
    const dist = Math.hypot(
      ICO_VERTS[i][0] - ICO_VERTS[j][0],
      ICO_VERTS[i][1] - ICO_VERTS[j][1],
      ICO_VERTS[i][2] - ICO_VERTS[j][2]
    );
    if (dist < 1.12) {
      ICO_EDGES.push([i, j]);
    }
  }
}

// Inner octahedron core for architectural geometric layering
const CORE_VERTS: Vec3[] = [
  [0, 0.52, 0],
  [0.52, 0, 0],
  [0, 0, 0.52],
  [-0.52, 0, 0],
  [0, 0, -0.52],
  [0, -0.52, 0],
];

const CORE_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

function rotate3D([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return [x3, y3, z2];
}

export function HeroPolyhedronCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let size = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      size = Math.max(240, Math.min(rect.width, rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      canvas.style.width = `${size}px`;
      canvas.style.height = `${size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    // Rotation & interactive mouse state
    let rotX = 0.42;
    let rotY = 0.28;
    let rotZ = 0.12;
    let coreRotY = 0;

    let targetTiltX = 0;
    let targetTiltY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let velocityBoost = 0;

    let lastPointerX = 0;
    let lastPointerY = 0;
    let hasLastPointer = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1.4, Math.min(1.4, (e.clientX - cx) / (rect.width * 0.65)));
      const ny = Math.max(-1.4, Math.min(1.4, (e.clientY - cy) / (rect.height * 0.65)));

      targetTiltY = nx * 0.62;
      targetTiltX = -ny * 0.52;

      if (hasLastPointer) {
        const speed = Math.hypot(e.clientX - lastPointerX, e.clientY - lastPointerY);
        // Accelerate rotation gracefully with pointer speed
        velocityBoost = Math.min(0.042, velocityBoost + speed * 0.00045);
      }
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      hasLastPointer = true;
    };

    const handlePointerLeave = () => {
      targetTiltX = 0;
      targetTiltY = 0;
      hasLastPointer = false;
    };

    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    let rafId = 0;
    let orbitalPhase = 0;

    const drawOrbitalRing = (
      cx: number,
      cy: number,
      radius: number,
      tiltX: number,
      tiltY: number,
      tiltZ: number,
      strokeStyle: string,
      dash: number[],
      satellitePhase: number,
      satelliteColor: string
    ) => {
      const segments = 72;
      ctx.save();
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = 0.9;
      ctx.setLineDash(dash);
      ctx.beginPath();

      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        const pt: Vec3 = [Math.cos(theta), 0, Math.sin(theta)];
        const [rx, ry, rz] = rotate3D(pt, tiltX, tiltY, tiltZ);
        const persp = 3.8 / (3.8 - rz * 0.55);
        const px = cx + rx * radius * persp;
        const py = cy + ry * radius * persp;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Coordinate tick marks at cardinal orbital points
      for (let t = 0; t < 4; t++) {
        const theta = (t / 4) * Math.PI * 2 + satellitePhase * 0.15;
        const inner = rotate3D([Math.cos(theta) * 0.96, 0, Math.sin(theta) * 0.96], tiltX, tiltY, tiltZ);
        const outer = rotate3D([Math.cos(theta) * 1.04, 0, Math.sin(theta) * 1.04], tiltX, tiltY, tiltZ);
        const p1 = 3.8 / (3.8 - inner[2] * 0.55);
        const p2 = 3.8 / (3.8 - outer[2] * 0.55);
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(cx + inner[0] * radius * p1, cy + inner[1] * radius * p1);
        ctx.lineTo(cx + outer[0] * radius * p2, cy + outer[1] * radius * p2);
        ctx.stroke();
      }

      // Luminous orbital node traveling along the hairline ring
      const satPt = rotate3D(
        [Math.cos(satellitePhase), 0, Math.sin(satellitePhase)],
        tiltX,
        tiltY,
        tiltZ
      );
      const satPersp = 3.8 / (3.8 - satPt[2] * 0.55);
      const sx = cx + satPt[0] * radius * satPersp;
      const sy = cy + satPt[1] * radius * satPersp;

      const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, 9);
      glow.addColorStop(0, satelliteColor);
      glow.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(sx, sy, 9, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = satelliteColor;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const icoRadius = size * 0.31;

      if (!prefersReducedMotion) {
        currentTiltX += (targetTiltX - currentTiltX) * 0.065;
        currentTiltY += (targetTiltY - currentTiltY) * 0.065;

        const baseSpeed = 0.0046;
        const speed = baseSpeed + velocityBoost;
        rotY += speed;
        rotX += speed * 0.48;
        rotZ += speed * 0.16;
        coreRotY -= speed * 1.45;
        orbitalPhase += 0.0085 + velocityBoost * 0.5;

        // Smooth exponential decay back to serene cruise speed
        velocityBoost *= 0.94;
      }

      const finalRotX = rotX + currentTiltX;
      const finalRotY = rotY + currentTiltY;

      // Subtle atmospheric backdrop halo behind the polyhedron
      const halo = ctx.createRadialGradient(cx, cy, icoRadius * 0.1, cx, cy, size * 0.48);
      halo.addColorStop(0, 'rgba(229, 169, 60, 0.08)');
      halo.addColorStop(0.55, 'rgba(76, 201, 240, 0.04)');
      halo.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.48, 0, Math.PI * 2);
      ctx.fill();

      // 1. Subtle Orbital Coordinate Rings (Amber-Gold + Ice-Cyan)
      drawOrbitalRing(
        cx,
        cy,
        size * 0.445,
        1.18 + currentTiltX * 0.35,
        0.22 + currentTiltY * 0.35,
        0.34,
        'rgba(229, 169, 60, 0.28)',
        [3, 5],
        orbitalPhase,
        '#E5A93C'
      );

      drawOrbitalRing(
        cx,
        cy,
        size * 0.405,
        -0.95 + currentTiltX * 0.28,
        -0.38 + currentTiltY * 0.28,
        -0.46,
        'rgba(76, 201, 240, 0.26)',
        [],
        -orbitalPhase * 0.8 + 1.8,
        '#4CC9F0'
      );

      // 2. Inner Counter-Rotating Architectural Core
      const projectedCore = CORE_VERTS.map((v) => {
        const [rx, ry, rz] = rotate3D(v, -finalRotX * 0.7, coreRotY, rotZ * 0.5);
        const persp = 3.5 / (3.5 - rz * 0.75);
        return {
          x: cx + rx * icoRadius * persp,
          y: cy + ry * icoRadius * persp,
          z: rz,
        };
      });

      ctx.strokeStyle = 'rgba(76, 201, 240, 0.26)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      for (const [aIdx, bIdx] of CORE_EDGES) {
        const a = projectedCore[aIdx];
        const b = projectedCore[bIdx];
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      // 3. Project Icosahedron Vertices
      const projectedVerts = ICO_VERTS.map((v, idx) => {
        const [rx, ry, rz] = rotate3D(v, finalRotX, finalRotY, rotZ);
        const persp = 3.4 / (3.4 - rz * 0.82);
        return {
          x: cx + rx * icoRadius * persp,
          y: cy + ry * icoRadius * persp,
          z: rz,
          isCyan: idx % 3 === 0,
        };
      });

      // Depth-sort edges so front wireframe lines sit crisply over back ones
      const sortedEdges = ICO_EDGES.map(([aIdx, bIdx]) => {
        const a = projectedVerts[aIdx];
        const b = projectedVerts[bIdx];
        return { a, b, avgZ: (a.z + b.z) * 0.5 };
      }).sort((e1, e2) => e1.avgZ - e2.avgZ);

      for (const edge of sortedEdges) {
        // Normalize depth from [-1, 1] to [0, 1]
        const depthNorm = Math.max(0, Math.min(1, (edge.avgZ + 1) * 0.5));
        const alpha = 0.14 + depthNorm * 0.62;
        const isCyanEdge = edge.a.isCyan && edge.b.isCyan;

        ctx.strokeStyle = isCyanEdge
          ? `rgba(76, 201, 240, ${(alpha * 0.92).toFixed(3)})`
          : depthNorm > 0.52
            ? `rgba(229, 169, 60, ${(alpha * 0.95).toFixed(3)})`
            : `rgba(244, 244, 240, ${(alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.75 + depthNorm * 0.6;
        ctx.beginPath();
        ctx.moveTo(edge.a.x, edge.a.y);
        ctx.lineTo(edge.b.x, edge.b.y);
        ctx.stroke();
      }

      // 4. Render Glowing Vertex Nodes (depth-sorted)
      const sortedVerts = [...projectedVerts].sort((a, b) => a.z - b.z);
      for (const v of sortedVerts) {
        const depthNorm = Math.max(0, Math.min(1, (v.z + 1) * 0.5));
        const nodeRadius = 1.6 + depthNorm * 1.9;
        const glowRadius = 5 + depthNorm * 9;

        const rgb = v.isCyan ? '76, 201, 240' : '229, 169, 60';
        const glowAlpha = 0.14 + depthNorm * 0.48;

        const nodeGlow = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, glowRadius);
        nodeGlow.addColorStop(0, `rgba(${rgb}, ${glowAlpha.toFixed(3)})`);
        nodeGlow.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = nodeGlow;
        ctx.beginPath();
        ctx.arc(v.x, v.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle =
          depthNorm > 0.62
            ? '#F4F4F0'
            : `rgba(${rgb}, ${(0.45 + depthNorm * 0.55).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(v.x, v.y, nodeRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[360px] sm:w-[360px]"
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D wireframe icosahedron with glowing vertices and orbital coordinate rings"
        role="img"
        className="block h-full w-full"
      />
    </div>
  );
}
