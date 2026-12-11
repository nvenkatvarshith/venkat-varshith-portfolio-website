import { useEffect, useRef } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number; // 0.35 (far) to 1.0 (near)
  vx: number;
  vy: number;
  radius: number;
  accent: 'amber' | 'cyan' | 'ivory';
}

interface Polyhedron {
  xRatio: number;
  yRatio: number;
  z: number;
  size: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  vRotX: number;
  vRotY: number;
  vRotZ: number;
  driftPhase: number;
  shape: 'octahedron' | 'cube' | 'diamond';
  accent: 'amber' | 'cyan';
}

type Vec3 = [number, number, number];

const OCTAHEDRON_VERTS: Vec3[] = [
  [0, 1, 0],
  [1, 0, 0],
  [0, 0, 1],
  [-1, 0, 0],
  [0, 0, -1],
  [0, -1, 0],
];

const OCTAHEDRON_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

const CUBE_VERTS: Vec3[] = [
  [-0.72, -0.72, -0.72],
  [0.72, -0.72, -0.72],
  [0.72, 0.72, -0.72],
  [-0.72, 0.72, -0.72],
  [-0.72, -0.72, 0.72],
  [0.72, -0.72, 0.72],
  [0.72, 0.72, 0.72],
  [-0.72, 0.72, 0.72],
];

const CUBE_EDGES: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const DIAMOND_VERTS: Vec3[] = [
  [0, 1.15, 0],
  [0.85, 0.15, 0],
  [0.26, 0.15, 0.81],
  [-0.69, 0.15, 0.5],
  [-0.69, 0.15, -0.5],
  [0.26, 0.15, -0.81],
  [0, -1.15, 0],
];

const DIAMOND_EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
  [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
  [1, 2], [2, 3], [3, 4], [4, 5], [5, 1],
];

function rotatePoint([x, y, z]: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y1 = y * cosX - z * sinX;
  const z1 = y * sinX + z * cosX;

  // Rotate Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x2 = x * cosY + z1 * sinY;
  const z2 = -x * sinY + z1 * cosY;

  // Rotate Z
  const cosZ = Math.cos(rz);
  const sinZ = Math.sin(rz);
  const x3 = x2 * cosZ - y1 * sinZ;
  const y3 = x2 * sinZ + y1 * cosZ;

  return [x3, y3, z2];
}

export function TechArtCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Create depth-layered constellation nodes
    const nodeCount = width < 768 ? 34 : 62;
    const nodes: Node3D[] = Array.from({ length: nodeCount }, (_, idx) => {
      const z = 0.35 + (idx % 10) * 0.068;
      const accent: Node3D['accent'] =
        idx % 7 === 0 ? 'amber' : idx % 9 === 0 ? 'cyan' : 'ivory';
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.24 * z,
        vy: (Math.random() - 0.5) * 0.2 * z,
        radius: 0.9 + z * 1.15,
        accent,
      };
    });

    // Sculptural 3D wireframe polyhedra floating in architectural depth
    const polyhedra: Polyhedron[] = [
      {
        xRatio: 0.78,
        yRatio: 0.28,
        z: 0.92,
        size: width < 768 ? 44 : 74,
        rotX: 0.5,
        rotY: 0.3,
        rotZ: 0.15,
        vRotX: 0.0024,
        vRotY: 0.0036,
        vRotZ: 0.0011,
        driftPhase: 0,
        shape: 'octahedron',
        accent: 'amber',
      },
      {
        xRatio: 0.14,
        yRatio: 0.72,
        z: 0.64,
        size: width < 768 ? 34 : 52,
        rotX: 0.8,
        rotY: 1.1,
        rotZ: 0.4,
        vRotX: -0.0018,
        vRotY: 0.0028,
        vRotZ: -0.0012,
        driftPhase: 2.1,
        shape: 'cube',
        accent: 'cyan',
      },
      {
        xRatio: 0.88,
        yRatio: 0.76,
        z: 0.52,
        size: width < 768 ? 28 : 42,
        rotX: 0.2,
        rotY: 0.9,
        rotZ: 0.2,
        vRotX: 0.0021,
        vRotY: -0.0025,
        vRotZ: 0.0016,
        driftPhase: 4.2,
        shape: 'diamond',
        accent: 'cyan',
      },
      {
        xRatio: 0.44,
        yRatio: 0.18,
        z: 0.42,
        size: width < 768 ? 24 : 34,
        rotX: 1.2,
        rotY: 0.4,
        rotZ: 0.7,
        vRotX: -0.0015,
        vRotY: -0.002,
        vRotZ: 0.0009,
        driftPhase: 1.3,
        shape: 'octahedron',
        accent: 'amber',
      },
    ];

    const pointer = {
      targetX: width * 0.65,
      targetY: height * 0.4,
      x: width * 0.65,
      y: height * 0.4,
      active: false,
    };

    let scrollY = window.scrollY;

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    if (!isCoarsePointer) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    }

    let animationFrameId = 0;
    let time = 0;

    const renderFrame = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.07;
      pointer.y += (pointer.targetY - pointer.y) * 0.07;

      // Subtle atmospheric dim as user scrolls deep below Hero
      const heroFactor = Math.max(0.42, 1 - scrollY / (height * 1.6));
      const parallaxX = isCoarsePointer ? 0 : (pointer.x / width - 0.5) * 34;
      const parallaxY = isCoarsePointer ? 0 : (pointer.y / height - 0.5) * 26;

      // 1. Subtle architectural radial aura behind focal polyhedron
      const auraGrad = ctx.createRadialGradient(
        width * 0.74 - parallaxX * 0.5,
        height * 0.34 - parallaxY * 0.5,
        20,
        width * 0.74 - parallaxX * 0.5,
        height * 0.34 - parallaxY * 0.5,
        Math.max(width, height) * 0.55
      );
      auraGrad.addColorStop(0, `rgba(229, 169, 60, ${0.045 * heroFactor})`);
      auraGrad.addColorStop(0.45, `rgba(76, 201, 240, ${0.024 * heroFactor})`);
      auraGrad.addColorStop(1, 'rgba(7, 8, 10, 0)');
      ctx.fillStyle = auraGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Update & draw constellation nodes
      const projectedNodes: { x: number; y: number; z: number; accent: Node3D['accent']; radius: number }[] = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < -30) n.x = width + 30;
          if (n.x > width + 30) n.x = -30;
          if (n.y < -30) n.y = height + 30;
          if (n.y > height + 30) n.y = -30;
        }

        const scrollOffset = ((scrollY * 0.14 * n.z) % (height + 60));
        let px = n.x - parallaxX * n.z;
        let py = n.y - parallaxY * n.z - scrollOffset;
        while (py < -30) py += height + 60;
        while (py > height + 30) py -= height + 60;

        projectedNodes.push({ x: px, y: py, z: n.z, accent: n.accent, radius: n.radius });
      }

      // Draw fine architectural hairline links between adjacent nodes
      const maxLinkDist = width < 768 ? 118 : 155;
      const maxLinkDistSq = maxLinkDist * maxLinkDist;

      ctx.lineWidth = 0.7;
      for (let i = 0; i < projectedNodes.length; i++) {
        const a = projectedNodes[i];
        for (let j = i + 1; j < projectedNodes.length; j++) {
          const b = projectedNodes[j];
          if (Math.abs(a.z - b.z) > 0.34) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxLinkDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxLinkDist) * 0.12 * heroFactor * ((a.z + b.z) * 0.5);
            ctx.strokeStyle = `rgba(244, 244, 240, ${alpha.toFixed(4)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw cursor interactive amber-gold & ice-cyan threads
      if (pointer.active && !isCoarsePointer) {
        const cursorRadius = 210;
        const cursorRadiusSq = cursorRadius * cursorRadius;

        for (let i = 0; i < projectedNodes.length; i++) {
          const n = projectedNodes[i];
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < cursorRadiusSq) {
            const dist = Math.sqrt(distSq);
            const strength = (1 - dist / cursorRadius) * heroFactor;
            const useCyan = n.accent === 'cyan' || i % 3 === 0;
            ctx.strokeStyle = useCyan
              ? `rgba(76, 201, 240, ${(strength * 0.32).toFixed(4)})`
              : `rgba(229, 169, 60, ${(strength * 0.36).toFixed(4)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw constellation node vertices
      for (let i = 0; i < projectedNodes.length; i++) {
        const n = projectedNodes[i];
        const alpha = (0.22 + n.z * 0.42) * heroFactor;
        if (n.accent === 'amber') {
          ctx.fillStyle = `rgba(229, 169, 60, ${(alpha * 1.15).toFixed(4)})`;
        } else if (n.accent === 'cyan') {
          ctx.fillStyle = `rgba(76, 201, 240, ${(alpha * 1.05).toFixed(4)})`;
        } else {
          ctx.fillStyle = `rgba(244, 244, 240, ${(alpha * 0.72).toFixed(4)})`;
        }
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Render 3D-projected floating architectural polyhedra
      for (let pIdx = 0; pIdx < polyhedra.length; pIdx++) {
        const p = polyhedra[pIdx];
        if (!prefersReducedMotion) {
          p.rotX += p.vRotX;
          p.rotY += p.vRotY;
          p.rotZ += p.vRotZ;
        }

        const verts =
          p.shape === 'octahedron'
            ? OCTAHEDRON_VERTS
            : p.shape === 'cube'
              ? CUBE_VERTS
              : DIAMOND_VERTS;
        const edges =
          p.shape === 'octahedron'
            ? OCTAHEDRON_EDGES
            : p.shape === 'cube'
              ? CUBE_EDGES
              : DIAMOND_EDGES;

        const driftY = prefersReducedMotion ? 0 : Math.sin(time + p.driftPhase) * 12;
        const driftX = prefersReducedMotion ? 0 : Math.cos(time * 0.7 + p.driftPhase) * 8;
        const scrollShift = (scrollY * 0.22 * p.z) % (height * 1.4);

        const cx = p.xRatio * width + driftX - parallaxX * (p.z * 1.25);
        let cy = p.yRatio * height + driftY - parallaxY * (p.z * 1.25) - scrollShift * 0.35;
        if (cy < -120) cy += height + 240;

        const projected: { x: number; y: number; depth: number }[] = verts.map((v) => {
          const [rx, ry, rz] = rotatePoint(v, p.rotX, p.rotY, p.rotZ);
          const perspective = 3.2 / (3.2 - rz * 0.65);
          return {
            x: cx + rx * p.size * perspective,
            y: cy + ry * p.size * perspective,
            depth: rz,
          };
        });

        // Subtle cursor proximity glow on polyhedron
        let cursorBoost = 0;
        if (pointer.active && !isCoarsePointer) {
          const distToPoly = Math.hypot(pointer.x - cx, pointer.y - cy);
          if (distToPoly < 260) {
            cursorBoost = (1 - distToPoly / 260) * 0.22;
          }
        }

        const baseEdgeAlpha = (0.13 + p.z * 0.08 + cursorBoost) * heroFactor;
        const strokeColor =
          p.accent === 'amber'
            ? `rgba(229, 169, 60, ${baseEdgeAlpha.toFixed(4)})`
            : `rgba(76, 201, 240, ${baseEdgeAlpha.toFixed(4)})`;

        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        for (let eIdx = 0; eIdx < edges.length; eIdx++) {
          const [aIdx, bIdx] = edges[eIdx];
          const a = projected[aIdx];
          const b = projected[bIdx];
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();

        // Highlight vertices
        for (let vIdx = 0; vIdx < projected.length; vIdx++) {
          const pt = projected[vIdx];
          const vAlpha = (0.28 + (pt.depth + 1) * 0.22 + cursorBoost) * heroFactor;
          ctx.fillStyle =
            p.accent === 'amber'
              ? `rgba(229, 169, 60, ${Math.min(0.85, vAlpha).toFixed(4)})`
              : `rgba(76, 201, 240, ${Math.min(0.85, vAlpha).toFixed(4)})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
