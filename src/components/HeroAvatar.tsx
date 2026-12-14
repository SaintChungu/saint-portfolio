import { useState, useEffect, useRef } from "react";

export function AvatarFollowPortrait({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [look, setLook] = useState({ x: 0, y: 0 });
  const [hasPhoto, setHasPhoto] = useState(true);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / 360));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / 360));
      setLook({ x: nx, y: ny });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transform: `perspective(900px) rotateY(${look.x * 10}deg) rotateX(${-look.y * 8}deg) translate3d(${look.x * 6}px, ${look.y * 4}px, 0)`,
        transition: "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative select-none ${className}`}
    >
      {/* Subtle dual-theme studio backlight halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 -z-10 rounded-full bg-black/[0.05] blur-3xl transition-colors dark:bg-white/[0.09]"
      />

      {hasPhoto ? (
        <img
          src="/saint-portrait.png"
          alt="Saint Chungu Chiungu portrait"
          onError={() => setHasPhoto(false)}
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, black 76%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 76%, transparent 100%)",
          }}
          className="mx-auto h-auto w-full object-contain contrast-[1.03] drop-shadow-[0_22px_32px_rgba(0,0,0,0.14)] dark:brightness-[1.04] dark:drop-shadow-[0_0_24px_rgba(255,255,255,0.14)]"
        />
      ) : (
        <svg viewBox="0 0 280 340" fill="none" role="img" aria-label="Saint Chungu Chiungu portrait" className="w-full h-auto">
          <path d="M58 320C64 268 96 244 140 244C184 244 216 268 222 320" fill="#171717" stroke="#262626" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M116 245L140 278L164 245" fill="#fafafa" />
          <rect x="122" y="204" width="36" height="44" rx="14" fill="#d99b72" />
          <g style={{ transform: `translate(${look.x * 5}px, ${look.y * 4}px)`, transition: "transform 110ms ease-out" }}>
            <rect x="86" y="76" width="108" height="136" rx="54" fill="#e2a77e" stroke="#1f1f1f" strokeWidth="2.5" />
            <path d="M84 128C82 84 106 58 140 58C174 58 198 84 196 128C190 98 172 86 140 86C108 86 90 98 84 128Z" fill="#171717" />
            <circle cx={114 + look.x * 4.5} cy={148 + look.y * 3.5} r="5" fill="#111111" />
            <circle cx={166 + look.x * 4.5} cy={148 + look.y * 3.5} r="5" fill="#111111" />
            <path d="M124 186C131 193 149 193 156 186" stroke="#171717" strokeWidth="2.6" strokeLinecap="round" />
          </g>
        </svg>
      )}
    </div>
  );
}
