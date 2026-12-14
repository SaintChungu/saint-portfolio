import { useState, useRef, useEffect } from "react";
import { ArrowUpRight } from "lucide-react";

export function SectionDivider() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-px opacity-30">
      <div className="absolute -inset-x-[129px] top-0 h-px bg-[var(--border)]" />
      <span className="absolute top-0 left-0 grid size-5 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--background)]">
        <span className="size-0.5 rounded-full bg-foreground/30" />
      </span>
      <span className="absolute top-0 right-0 grid size-5 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[var(--background)]">
        <span className="size-0.5 rounded-full bg-foreground/30" />
      </span>
    </div>
  );
}

export function HeroAuroraBackground({ dark }: { dark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let raf = 0;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const render = () => {
      t += 0.009;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const x1 = w * 0.5 + Math.sin(t) * (w * 0.18);
      const y1 = h * 0.2 + Math.cos(t * 0.85) * 40;
      const g1 = ctx.createRadialGradient(x1, y1, 10, x1, y1, w * 0.48);
      if (dark) {
        g1.addColorStop(0, "rgba(255, 255, 255, 0.08)");
        g1.addColorStop(0.55, "rgba(161, 161, 170, 0.03)");
        g1.addColorStop(1, "rgba(0, 0, 0, 0)");
      } else {
        g1.addColorStop(0, "rgba(212, 212, 216, 0.5)");
        g1.addColorStop(0.55, "rgba(244, 244, 245, 0.3)");
        g1.addColorStop(1, "rgba(255, 255, 255, 0)");
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [dark]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        src="/hero-bg.mp4"
        onError={(e) => { (e.currentTarget as HTMLVideoElement).style.display = "none"; }}
        className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-soft-light"
      />
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}

export function LiquidAboutButton({ onComplete }: { onComplete: () => void }) {
  const [holding, setHolding] = useState(false);
  const timerRef = useRef<number | null>(null);

  const startHold = () => {
    setHolding(true);
    timerRef.current = window.setTimeout(() => {
      setHolding(false);
      onComplete();
    }, 900);
  };

  const endHold = () => {
    setHolding(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  };

  return (
    <button
      type="button"
      onPointerDown={startHold}
      onPointerUp={endHold}
      onPointerLeave={endHold}
      onPointerCancel={endHold}
      onClick={onComplete}
      className="relative inline-grid h-11 min-w-0 touch-none place-items-center overflow-hidden rounded-full border border-[var(--border)] bg-[var(--background)] px-5 text-sm font-medium text-[var(--foreground)] select-none outline-none transition-transform active:scale-[0.98]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[var(--hero-liquid)] text-[var(--hero-liquid)] transition-transform ease-linear"
        style={{
          transitionDuration: holding ? "900ms" : "240ms",
          transform: holding ? "translateY(0%)" : "translateY(118%)",
        }}
      >
        <svg viewBox="0 0 240 24" preserveAspectRatio="none" className="absolute -top-5 left-0 h-6 w-[200%]">
          <path d="M0 12C20 2 40 2 60 12s40 10 60 0 40-10 60 0 40 10 60 0v12H0Z" fill="currentColor" />
        </svg>
      </span>
      <span className={`relative z-10 font-medium transition-colors ${holding ? "text-[var(--primary-foreground)]" : ""}`}>
        {holding ? "Keep holding" : "About me"}
      </span>
    </button>
  );
}

export function MetallicWorkButton({ href = "#work", label = "See my work" }: { href?: string; label?: string }) {
  return (
    <a
      href={href}
      className="group relative isolate inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-5 text-sm font-medium text-[var(--foreground)] select-none shadow-[0_8px_22px_rgba(0,0,0,0.12)] transition-transform hover:scale-[1.02] active:scale-[0.96]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[-18%] z-0 w-[136%] rounded-[inherit] bg-[linear-gradient(105deg,#171717_0%,#737373_14%,#fafafa_26%,#525252_38%,#0a0a0a_50%,#a3a3a3_64%,#fff_75%,#404040_87%,#171717_100%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[1.5px] z-[2] rounded-[inherit] bg-[var(--background)] transition-colors group-hover:bg-[var(--muted)]"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {label}
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  );
}

export function FiveDotPill({
  href,
  label,
  external = false,
  compact = false,
}: {
  href: string;
  label: string;
  external?: boolean;
  compact?: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  const dots = (
    <svg viewBox="0 0 20 28" fill="none" aria-hidden="true" className="h-5 w-3.5">
      <circle cx="4" cy="4" r="2" fill="currentColor" />
      <circle cx="10" cy="9" r="2" fill="currentColor" />
      <circle cx="16" cy="14" r="2" fill="currentColor" />
      <circle cx="10" cy="19" r="2" fill="currentColor" />
      <circle cx="4" cy="24" r="2" fill="currentColor" />
    </svg>
  );

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center overflow-hidden rounded-full bg-[var(--primary)] p-1.5 text-[var(--primary-foreground)] select-none shadow-[0_10px_30px_-10px_rgb(0_0_0/0.25)] transition-transform active:scale-[0.97] ${
        compact ? "h-11 w-11 sm:w-auto" : "h-11"
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-1.5 left-1.5 z-10 overflow-hidden rounded-full bg-neutral-700 text-white dark:bg-neutral-300 dark:text-neutral-950 transition-all duration-300"
        style={{ width: hovered ? "calc(100% - 12px)" : "32px" }}
      >
        <span className={`absolute inset-0 grid place-items-center transition-opacity ${hovered ? "opacity-0" : "opacity-100"}`}>
          {dots}
        </span>
        <span className="absolute inset-0 flex items-center justify-around px-3">
          {[1, 0.78, 0.54, 0.32, 0.16].map((op, i) => (
            <span
              key={i}
              style={{ opacity: hovered ? op : 0, transform: hovered ? "translateX(0px)" : "translateX(-6px)" }}
              className="inline-grid place-items-center transition-all duration-200"
            >
              {dots}
            </span>
          ))}
        </span>
      </span>
      <span
        className={`relative z-0 mr-4 whitespace-nowrap text-sm font-medium transition-all duration-200 ${
          compact ? "hidden sm:inline ml-[44px]" : "ml-[44px]"
        } ${hovered ? "opacity-0 translate-x-1.5" : "opacity-100 translate-x-0"}`}
      >
        {label}
      </span>
    </a>
  );
}
