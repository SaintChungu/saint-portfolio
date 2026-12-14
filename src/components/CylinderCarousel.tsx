import { useState, useEffect, useRef } from "react";
import { CYLINDER_LANGUAGES } from "../data/portfolioData";
import { SectionDivider } from "./HeroControls";

export function CylinderLanguageSection({ dark }: { dark: boolean }) {
  const [scroll, setScroll] = useState(3);
  const [paused, setPaused] = useState(false);
  const dragRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 3,
  });

  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!dragRef.current.active) {
        setScroll((s) => s + 0.35 * dt);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const count = CYLINDER_LANGUAGES.length;

  return (
    <section aria-label="Core Languages and Production Stack" className="overflow-x-clip px-6 md:px-10">
      <div className="mx-auto w-full max-w-[1200px] border-x border-foreground/5 py-6">
        <SectionDivider />
        <div className="flex items-center justify-between px-3 py-2.5">
          <h2 className="text-base font-medium leading-[1.2]">Core languages &amp; production stack</h2>
          <span className="font-mono text-xs text-[var(--muted-foreground)]">Drag or hover to inspect</span>
        </div>

        <div
          role="application"
          aria-roledescription="carousel"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => {
            setPaused(false);
            dragRef.current.active = false;
          }}
          onPointerDown={(e) => {
            dragRef.current = { active: true, startX: e.clientX, startScroll: scroll };
          }}
          onPointerMove={(e) => {
            if (!dragRef.current.active) return;
            const dx = e.clientX - dragRef.current.startX;
            setScroll(dragRef.current.startScroll - dx / 140);
          }}
          onPointerUp={() => {
            dragRef.current.active = false;
          }}
          className="relative h-[220px] w-full cursor-grab active:cursor-grabbing select-none overflow-hidden rounded-[24px] bg-[var(--secondary)]/50"
        >
          {CYLINDER_LANGUAGES.map((item, i) => {
            let rel = i - scroll;
            rel = rel - Math.round(rel / count) * count;
            const absRel = Math.abs(rel);
            if (absRel > 3.6) return null;

            const angle = Math.max(-1.45, Math.min(1.45, rel * 0.42));
            const x = 360 * Math.sin(angle);
            const scale = Math.max(0.56, 1 - absRel * 0.13);
            const y = 32 * (0.45 - Math.pow(x / 400, 2));
            const isCenter = absRel < 0.55;

            return (
              <div
                key={item.name}
                style={{
                  width: 148,
                  height: 148,
                  marginLeft: -74,
                  marginTop: -74,
                  transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
                  zIndex: Math.round(20 - absRel * 4),
                }}
                className={`group absolute top-1/2 left-1/2 flex flex-col items-center justify-center rounded-full border p-3 text-center transition-colors duration-300 ${
                  dark
                    ? "border-white/15 bg-zinc-900/95 shadow-lg"
                    : "border-black/[0.06] bg-white shadow-[0_8px_24px_rgb(0_0_0/0.06)]"
                }`}
              >
                <span
                  style={{ backgroundColor: isCenter ? item.color : undefined }}
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl font-mono text-sm font-bold transition-all duration-300 ${
                    isCenter
                      ? "text-white scale-105"
                      : dark
                      ? "bg-zinc-800 text-zinc-400 group-hover:text-white"
                      : "bg-zinc-100 text-zinc-500 group-hover:text-zinc-950"
                  }`}
                >
                  {item.code}
                </span>
                <span className="mt-2 text-xs font-bold tracking-tight">{item.name}</span>
                <span className="text-[10px] text-[var(--muted-foreground)] leading-tight mt-0.5">{item.sub}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
