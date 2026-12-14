import { useEffect, useRef } from "react";
import { SKILL_HUBS } from "../data/portfolioData";

interface Node3D {
  label: string;
  hub: boolean;
  x: number;
  y: number;
  z: number;
}

export function SkillsNetwork({ dark }: { dark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const nodes: Node3D[] = [];
    const edges: [number, number][] = [];
    const hubIndices: number[] = [];

    SKILL_HUBS.forEach((hub, i) => {
      const y = 1 - (2 * (i + 0.5)) / SKILL_HUBS.length;
      const r = Math.sqrt(1 - y * y);
      const theta = i * Math.PI * (3 - Math.sqrt(5));
      hubIndices.push(nodes.length);
      nodes.push({ label: hub.name, hub: true, x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
    });

    for (let i = 0; i < hubIndices.length; i++) {
      for (let j = i + 1; j < hubIndices.length; j++) {
        edges.push([hubIndices[i], hubIndices[j]]);
      }
    }

    SKILL_HUBS.forEach((hub, hIdx) => {
      const hNode = nodes[hubIndices[hIdx]];
      hub.skills.forEach((skill, sIdx) => {
        const a = (sIdx / hub.skills.length) * Math.PI * 2 + hIdx * 0.7;
        const spread = 0.52;
        const nx = hNode.x + Math.cos(a) * spread;
        const ny = hNode.y + Math.sin(a) * spread;
        const nz = hNode.z + Math.sin(a * 1.4) * spread;
        const len = Math.hypot(nx, ny, nz) || 1;
        const idx = nodes.length;
        nodes.push({ label: skill, hub: false, x: nx / len, y: ny / len, z: nz / len });
        edges.push([hubIndices[hIdx], idx]);
      });
    });

    let rotY = 0.6;
    let rotX = -0.22;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let hoverIdx = -1;
    let projected: { x: number; y: number; depth: number }[] = [];
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      if (!dragging) rotY += 0.0028;

      const radius = Math.min(w * 0.36, h * 0.38);
      projected = nodes.map((n) => {
        const x1 = n.x * Math.cos(rotY) + n.z * Math.sin(rotY);
        const z1 = -n.x * Math.sin(rotY) + n.z * Math.cos(rotY);
        const y2 = n.y * Math.cos(rotX) - z1 * Math.sin(rotX);
        const z2 = n.y * Math.sin(rotX) + z1 * Math.cos(rotX);
        const scale = 3.2 / (3.2 + z2);
        return { x: w / 2 + x1 * radius * scale, y: h / 2 + y2 * radius * scale, depth: z2 };
      });

      const ink = dark ? "#ededed" : "#171717";
      const muted = dark ? "#a1a1aa" : "#737373";

      ctx.lineWidth = 1;
      ctx.strokeStyle = ink;
      for (const [a, b] of edges) {
        const pa = projected[a];
        const pb = projected[b];
        const isLit = hoverIdx >= 0 && (a === hoverIdx || b === hoverIdx);
        ctx.globalAlpha = isLit ? 0.75 : hoverIdx >= 0 ? 0.05 : 0.14;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }

      const order = nodes.map((_, i) => i).sort((a, b) => projected[b].depth - projected[a].depth);
      ctx.textAlign = "center";
      ctx.textBaseline = "top";

      for (const i of order) {
        const n = nodes[i];
        const p = projected[i];
        const front = (1 - p.depth) / 2;
        const r = (n.hub ? 5.5 : 3.2) * (0.75 + 0.5 * front);
        ctx.globalAlpha = n.hub ? 0.95 : 0.35 + 0.65 * front;
        ctx.fillStyle = n.hub ? "#10b981" : ink;
        ctx.beginPath();
        ctx.arc(p.x, p.y, i === hoverIdx ? r + 2 : r, 0, Math.PI * 2);
        ctx.fill();

        if (n.hub || p.depth < 0.15 || i === hoverIdx) {
          ctx.fillStyle = n.hub ? ink : muted;
          ctx.font = `${n.hub ? 600 : 400} ${n.hub ? 12.5 : 11}px "Plus Jakarta Sans", sans-serif`;
          ctx.fillText(n.label, p.x, p.y + r + 5);
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      if (dragging) {
        rotY += (e.clientX - lastX) * 0.006;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + (e.clientY - lastY) * 0.006));
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      let best = -1;
      let dist = 18;
      projected.forEach((p, idx) => {
        if (p.depth > 0.35) return;
        const d = Math.hypot(p.x - mx, p.y - my);
        if (d < dist) { dist = d; best = idx; }
      });
      hoverIdx = best;
    };
    const onUp = () => { dragging = false; };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [dark]);

  return (
    <figure className="relative w-full">
      <canvas ref={canvasRef} aria-hidden="true" className="block h-[420px] sm:h-[540px] w-full cursor-grab active:cursor-grabbing touch-pan-y select-none" />
      <figcaption className="sr-only">
        <ul>
          {SKILL_HUBS.map((h) => (
            <li key={h.name}>{h.name}: {h.skills.join(", ")}</li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
