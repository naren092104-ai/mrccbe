import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

export type LatticeMode = 'lattice' | 'transport' | 'polymer';

interface MolecularLatticeCanvasProps {
  mode: LatticeMode;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
  kind: 'host' | 'ion' | 'oxygen';
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * High-performance 3D-projected crystalline lattice & ion transport canvas.
 * Automatically pauses RAF when scrolled out of the viewport to prevent CPU/GPU lag.
 */
export function MolecularLatticeCanvas({
  mode,
  className = '',
}: MolecularLatticeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ rx: 0.35, ry: 0.45, targetRx: 0.35, targetRy: 0.45 });
  const modeRef = useRef<LatticeMode>(mode);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const nodes: Vec3[] = [];
    const edges: [number, number][] = [];
    const spacing = 68;
    const gridIndex = (ix: number, iy: number, iz: number) => ix * 9 + iy * 3 + iz;

    for (let ix = 0; ix < 3; ix += 1) {
      for (let iy = 0; iy < 3; iy += 1) {
        for (let iz = 0; iz < 3; iz += 1) {
          const isCenter = ix === 1 && iy === 1 && iz === 1;
          nodes.push({
            x: (ix - 1) * spacing,
            y: (iy - 1) * spacing,
            z: (iz - 1) * spacing,
            kind: isCenter ? 'ion' : (ix + iy + iz) % 2 === 0 ? 'host' : 'oxygen',
          });
        }
      }
    }

    for (let ix = 0; ix < 3; ix += 1) {
      for (let iy = 0; iy < 3; iy += 1) {
        for (let iz = 0; iz < 3; iz += 1) {
          const a = gridIndex(ix, iy, iz);
          if (ix < 2) edges.push([a, gridIndex(ix + 1, iy, iz)]);
          if (iy < 2) edges.push([a, gridIndex(ix, iy + 1, iz)]);
          if (iz < 2) edges.push([a, gridIndex(ix, iy, iz + 1)]);
        }
      }
    }

    const particles: Particle[] = Array.from({ length: 24 }, (_, idx) => ({
      x: ((idx * 97) % 100) / 100,
      y: ((idx * 53) % 100) / 100,
      vx: (((idx % 5) - 2) * 0.00018) || 0.00012,
      vy: (((idx % 7) - 3) * 0.00014) || -0.0001,
      r: 1 + (idx % 3) * 0.55,
      alpha: 0.18 + (idx % 4) * 0.08,
    }));

    let viewWidth = 0;
    let viewHeight = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = parent.getBoundingClientRect();
      viewWidth = rect.width;
      viewHeight = rect.height;
      canvas.width = Math.max(1, Math.floor(viewWidth * dpr));
      canvas.height = Math.max(1, Math.floor(viewHeight * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handlePointerMove = (event: PointerEvent) => {
      if (viewWidth === 0 || viewHeight === 0) return;
      const rect = canvas.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / viewWidth - 0.5;
      const ny = (event.clientY - rect.top) / viewHeight - 0.5;
      pointerRef.current.targetRy = nx * 1.15 + 0.45;
      pointerRef.current.targetRx = -ny * 0.85 + 0.32;
    };

    canvas.addEventListener('pointermove', handlePointerMove, { passive: true });

    let frameId = 0;
    let isVisible = true;
    const start = performance.now();

    const draw = (now: number) => {
      if (!isVisible) return;
      const width = viewWidth;
      const height = viewHeight;
      if (width <= 0 || height <= 0) {
        if (!prefersReduced) frameId = requestAnimationFrame(draw);
        return;
      }

      const t = prefersReduced ? 0 : (now - start) * 0.001;
      const currentMode = modeRef.current;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (!prefersReduced) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(147, 197, 253, ${p.alpha})`;
        ctx.fill();
      }

      const pState = pointerRef.current;
      pState.rx += (pState.targetRx - pState.rx) * 0.06;
      pState.ry += (pState.targetRy - pState.ry) * 0.06;

      const angleX = pState.rx + Math.sin(t * 0.35) * 0.08;
      const angleY = pState.ry + t * 0.24;

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const centerX = width * 0.52;
      const centerY = height * 0.5;
      const scaleFactor = Math.min(width, height) / 360;
      const focal = 460;

      const project = (vx: number, vy: number, vz: number) => {
        const sx = vx * scaleFactor;
        const sy = vy * scaleFactor;
        const sz = vz * scaleFactor;

        const x1 = sx * cosY - sz * sinY;
        const z1 = sx * sinY + sz * cosY;
        const y2 = sy * cosX - z1 * sinX;
        const z2 = sy * sinX + z1 * cosX;

        const perspective = focal / (focal + z2 + 120);
        return {
          x: centerX + x1 * perspective,
          y: centerY + y2 * perspective,
          z: z2,
          scale: perspective,
        };
      };

      const projected = nodes.map((node, idx) => {
        let nx = node.x;
        let ny = node.y;
        let nz = node.z;

        if (currentMode === 'polymer') {
          ny += Math.sin(t * 1.4 + idx * 0.6) * 8;
          nx += Math.cos(t * 1.1 + idx * 0.4) * 5;
        }

        return {
          ...project(nx, ny, nz),
          kind: node.kind,
          idx,
        };
      });

      ctx.lineWidth = 1;
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depthAlpha = Math.max(0.12, Math.min(0.45, (a.scale + b.scale) * 0.24));

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          currentMode === 'transport'
            ? `rgba(34, 211, 238, ${depthAlpha * 0.85})`
            : `rgba(148, 163, 184, ${depthAlpha})`;
        ctx.stroke();
      }

      const ionPaths = [
        [0, 13, 26],
        [2, 13, 24],
        [6, 13, 20],
        [8, 13, 18],
      ];

      const hopPhase = (t * 0.55) % 1;
      for (let k = 0; k < ionPaths.length; k += 1) {
        const path = ionPaths[k];
        const localPhase = (hopPhase + k * 0.25) % 1;
        const seg = localPhase < 0.5 ? 0 : 1;
        const frac = seg === 0 ? localPhase * 2 : (localPhase - 0.5) * 2;
        const nA = nodes[path[seg]];
        const nB = nodes[path[seg + 1]];
        const ix = nA.x + (nB.x - nA.x) * frac;
        const iy = nA.y + (nB.y - nA.y) * frac;
        const iz = nA.z + (nB.z - nA.z) * frac;
        const pt = project(ix, iy, iz);

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 10 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.22)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 3.6 * pt.scale, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
      }

      const sorted = [...projected].sort((a, b) => b.z - a.z);
      for (const atom of sorted) {
        const radius =
          atom.kind === 'ion'
            ? 7.5 * atom.scale
            : atom.kind === 'host'
              ? 5.2 * atom.scale
              : 3.4 * atom.scale;

        ctx.beginPath();
        ctx.arc(atom.x, atom.y, radius, 0, Math.PI * 2);

        if (atom.kind === 'ion') {
          ctx.fillStyle = '#22D3EE';
          ctx.fill();
          ctx.lineWidth = 1.4;
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.stroke();
        } else if (atom.kind === 'host') {
          ctx.fillStyle = '#0A66C2';
          ctx.fill();
          ctx.lineWidth = 1.2;
          ctx.strokeStyle = '#93C5FD';
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(226, 232, 240, 0.85)';
          ctx.fill();
        }
      }

      if (!prefersReduced && isVisible) {
        frameId = requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const nextVisible = entry.isIntersecting;
        if (nextVisible && !isVisible) {
          isVisible = true;
          if (!prefersReduced) frameId = requestAnimationFrame(draw);
        } else if (!nextVisible) {
          isVisible = false;
          cancelAnimationFrame(frameId);
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    frameId = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointermove', handlePointerMove);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`w-full h-full block ${className}`}
    />
  );
}
