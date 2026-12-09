"use client";

import { useEffect, useRef } from "react";

/**
 * Animated network-topology background.
 * Nodes form a sparse mesh; "packets" travel along links; the pointer
 * lights up nearby nodes. Pauses off-screen and respects reduced motion.
 */

type Node = { x: number; y: number; vx: number; vy: number; r: number; hub: boolean };
type Packet = { a: number; b: number; t: number; speed: number };

function rgb(varName: string, alpha: number) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || "34 225 255";
  return `rgb(${v} / ${alpha})`;
}

// small deterministic PRNG so the layout is stable between renders
function prng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

export function NetworkCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0,
      h = 0,
      dpr = 1,
      raf = 0,
      running = true;
    let nodes: Node[] = [];
    let edges: [number, number][] = [];
    let packets: Packet[] = [];
    const pointer = { x: -9999, y: -9999 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const rand = prng(42);
      const count = Math.round(Math.min(70, Math.max(26, (w * h) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: rand() * w,
        y: rand() * h,
        vx: (rand() - 0.5) * 0.12,
        vy: (rand() - 0.5) * 0.12,
        r: 1.2 + rand() * 1.4,
        hub: rand() < 0.12,
      }));

      // connect each node to its 2 nearest neighbours (hubs get 4)
      const set = new Set<string>();
      edges = [];
      nodes.forEach((n, i) => {
        const near = nodes
          .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
          .filter((o) => o.j !== i)
          .sort((a, b) => a.d - b.d)
          .slice(0, n.hub ? 4 : 2);
        near.forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`;
          if (!set.has(key)) {
            set.add(key);
            edges.push([i, j]);
          }
        });
      });
      packets = Array.from({ length: Math.round(edges.length * 0.35) }, () => spawn(rand));
    };

    const spawn = (r: () => number = Math.random): Packet => {
      const e = edges[Math.floor(r() * edges.length)];
      const flip = r() < 0.5;
      return { a: flip ? e[1] : e[0], b: flip ? e[0] : e[1], t: r(), speed: 0.002 + r() * 0.004 };
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const lineC = rgb("--signal", 0.16);
      const nodeC = rgb("--lambda", 0.55);
      const hubC = rgb("--lambda", 0.9);
      const pkC = rgb("--lambda", 0.95);

      // links
      ctx.lineWidth = 1;
      ctx.strokeStyle = lineC;
      ctx.beginPath();
      edges.forEach(([a, b]) => {
        ctx.moveTo(nodes[a].x, nodes[a].y);
        ctx.lineTo(nodes[b].x, nodes[b].y);
      });
      ctx.stroke();

      // pointer proximity links
      nodes.forEach((n) => {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (d < 170) {
          ctx.strokeStyle = rgb("--lambda", 0.35 * (1 - d / 170));
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      });

      // nodes
      nodes.forEach((n) => {
        const d = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        const boost = d < 170 ? 1 + (1 - d / 170) * 1.6 : 1;
        ctx.fillStyle = n.hub ? hubC : nodeC;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * boost * (n.hub ? 1.6 : 1), 0, Math.PI * 2);
        ctx.fill();
        if (n.hub) {
          ctx.strokeStyle = rgb("--lambda", 0.18);
          ctx.beginPath();
          ctx.arc(n.x, n.y, 7 * boost, 0, Math.PI * 2);
          ctx.stroke();
        }
      });

      // packets
      packets.forEach((p) => {
        const A = nodes[p.a],
          B = nodes[p.b];
        const x = A.x + (B.x - A.x) * p.t;
        const y = A.y + (B.y - A.y) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
        g.addColorStop(0, pkC);
        g.addColorStop(1, rgb("--lambda", 0));
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 6, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const step = () => {
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });
      packets.forEach((p, i) => {
        p.t += p.speed;
        if (p.t >= 1) {
          // hop onward to a neighbouring link, like a packet being forwarded
          const next = edges.filter(([a, b]) => (a === p.b || b === p.b) && !(a === p.a || b === p.a));
          if (next.length && Math.random() < 0.8) {
            const e = next[Math.floor(Math.random() * next.length)];
            packets[i] = { a: p.b, b: e[0] === p.b ? e[1] : e[0], t: 0, speed: p.speed };
          } else packets[i] = spawn();
        }
      });
    };

    const loop = () => {
      if (!running) return;
      step();
      draw();
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduce) draw();
    else loop();

    const onResize = () => {
      build();
      if (reduce) draw();
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      if (reduce) draw();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      const vis = entry.isIntersecting && !document.hidden;
      if (vis && !running && !reduce) {
        running = true;
        loop();
      } else if (!vis) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(canvas);

    // redraw with new colours when the theme class changes
    const mo = new MutationObserver(() => draw());
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={`h-full w-full ${className}`} aria-hidden />;
}
