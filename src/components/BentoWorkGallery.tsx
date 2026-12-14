import { useState, useEffect } from "react";
import { Printer, RefreshCw, Check, Copy, Activity } from "lucide-react";
import { SectionDivider } from "./HeroControls";

export function BentoWorkGallery() {
  const [printed, setPrinted] = useState(true);
  const [liquid, setLiquid] = useState(72);
  const [otp, setOtp] = useState("482910");
  const [copied, setCopied] = useState(false);
  const [ptIdx, setPtIdx] = useState(4);
  const [cIdx, setCIdx] = useState(3);
  const [lane, setLane] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setLane((s) => (s + 1) % 3), 1700);
    return () => clearInterval(t);
  }, []);

  const pts = [
    { d: "Sep 05", v: "18.4M", y: 66 },
    { d: "Sep 12", v: "24.1M", y: 52 },
    { d: "Sep 18", v: "27.8M", y: 44 },
    { d: "Sep 22", v: "32.3M", y: 28 },
    { d: "Sep 26", v: "36.0M", y: 14 },
  ];
  const candles = [
    { t: "09h", h: 30, up: true, v: "R1,420" },
    { t: "11h", h: 46, up: true, v: "R2,890" },
    { t: "13h", h: 24, up: false, v: "R1,950" },
    { t: "15h", h: 52, up: true, v: "R4,180" },
    { t: "17h", h: 38, up: true, v: "R3,640" },
  ];
  const tile = "relative overflow-clip rounded-[20px] border border-[var(--border)] bg-[var(--background)] p-5 flex flex-col justify-between shadow-2xs";

  return (
    <section aria-labelledby="work-gallery-title" className="overflow-x-clip px-6 md:px-10">
      <div className="mx-auto w-full max-w-[1200px] border-x border-foreground/5">
        <SectionDivider />
        <h2 id="work-gallery-title" className="px-3 md:px-6 py-8 text-2xl font-medium leading-[1.2] sm:text-4xl lg:text-[42px] tracking-tight">
          Designed components and products directly rooted in user discovery, bridging raw customer insights with intuitive UI/UX and core functional requirements.
        </h2>
        <div className="flex justify-center px-3 md:px-6 pb-10">
          <div className="w-full max-w-[1024px] rounded-[24px] border border-[var(--border)] bg-[var(--secondary)]/60 p-3 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className={tile}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold">Zula POS Receipt</span>
                  <button type="button" onClick={() => { setPrinted(false); setTimeout(() => setPrinted(true), 120); }} className="inline-flex items-center gap-1 rounded-full bg-[var(--secondary)] px-2.5 py-1 text-[11px] font-medium hover:opacity-80">
                    <Printer className="size-3" /> Print
                  </button>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--secondary)]/70 p-3 overflow-hidden">
                  <div className={`rounded-xl bg-[var(--background)] p-3 font-mono text-[11px] transition-all duration-500 ${printed ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"}`}>
                    <div className="flex justify-between font-bold border-b border-dashed border-[var(--border)] pb-1 mb-1"><span>ZULA #4182</span><span className="text-emerald-500">PAID</span></div>
                    <div className="flex justify-between"><span>2x Full Kota</span><span>R90.00</span></div>
                    <div className="flex justify-between"><span>1x 2L Coke</span><span>R28.00</span></div>
                    <div className="flex justify-between font-bold pt-1 mt-1 border-t border-dashed border-[var(--border)]"><span>TOTAL</span><span>R118.00</span></div>
                  </div>
                </div>
              </div>
              <div className={tile}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold">Storage Gauge</span>
                  <div className="flex gap-1">
                    {[42, 72, 94].map((v) => (
                      <button key={v} type="button" onClick={() => setLiquid(v)} className={`rounded-full px-2 py-0.5 text-[10px] font-mono ${liquid === v ? "bg-emerald-500 text-white" : "bg-[var(--secondary)]"}`}>
                        {v}%
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-center py-2">
                  <div className="relative size-28 rounded-full border border-[var(--border)] bg-[var(--secondary)] overflow-hidden flex items-center justify-center">
                    <div className={`absolute bottom-0 inset-x-0 transition-all duration-500 ${liquid > 90 ? "bg-rose-500" : "bg-emerald-500"}`} style={{ height: `${liquid}%` }} />
                    <span className={`relative z-10 text-xl font-bold ${liquid > 52 ? "text-white" : ""}`}>{liquid}%</span>
                  </div>
                </div>
              </div>

              <div className={tile}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold">OTP Vault</span>
                  <button type="button" onClick={() => { setOtp(String(Math.floor(100000 + Math.random() * 900000))); setCopied(false); }} className="rounded-full bg-[var(--secondary)] p-1.5">
                    <RefreshCw className="size-3" />
                  </button>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--secondary)]/70 p-4 flex flex-col items-center gap-3">
                  <div className="flex gap-1">
                    {otp.split("").map((d, idx) => (
                      <span key={idx} className="grid size-7 place-items-center rounded-lg border border-[var(--border)] bg-[var(--background)] font-mono text-xs font-bold">{d}</span>
                    ))}
                  </div>
                  <button type="button" onClick={() => { navigator.clipboard?.writeText(otp); setCopied(true); setTimeout(() => setCopied(false), 1500); }} className="inline-flex items-center gap-1.5 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] px-3 py-1 text-[11px] font-medium">
                    {copied ? <Check className="size-3 text-emerald-400" /> : <Copy className="size-3" />}
                    {copied ? "Verified & Copied" : "Copy Code"}
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className={tile}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold">API Budget Forecast</span>
                  <span className="font-mono text-[11px] text-emerald-500">{pts[ptIdx].d} ? {pts[ptIdx].v}</span>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--secondary)]/60 p-3">
                  <svg viewBox="0 0 220 80" className="w-full h-24 overflow-visible">
                    <polyline fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" points="10,66 60,52 110,44 160,28 210,14" />
                    {pts.map((p, i) => (
                      <circle key={p.d} cx={10 + i * 50} cy={p.y} r={ptIdx === i ? 5 : 3.5} fill={ptIdx === i ? "#10b981" : "var(--background)"} stroke="#10b981" strokeWidth="2" className="cursor-pointer" onMouseEnter={() => setPtIdx(i)} />
                    ))}
                  </svg>
                </div>
              </div>

              <div className={tile}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold">Daily Revenue Sessions</span>
                  <span className="font-mono text-[11px] text-emerald-500">{candles[cIdx].t} ? {candles[cIdx].v}</span>
                </div>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--secondary)]/60 h-28 flex items-center justify-around p-3">
                  {candles.map((c, i) => (
                    <button key={c.t} type="button" onMouseEnter={() => setCIdx(i)} onClick={() => setCIdx(i)} className="flex flex-col items-center gap-1">
                      <div className="w-0.5 h-3 bg-foreground/25" />
                      <div style={{ height: `${c.h}px` }} className={`w-3.5 rounded-sm ${c.up ? "bg-emerald-500" : "bg-rose-500"}`} />
                      <div className="w-0.5 h-3 bg-foreground/25" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={tile}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold">Agent Execution Lanes ? Parallel Task Orchestration</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-500">
                  <Activity className="size-3.5 animate-pulse" /> 3 workers active
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { name: "Lead Planner", step: "Split basket & branch routing" },
                  { name: "Inventory Worker", step: "Verify live SKU stock & pricing" },
                  { name: "Dispatch Writer", step: "Push WhatsApp receipt & kitchen ticket" },
                ].map((item, i) => (
                  <div key={item.name} className={`rounded-2xl border p-3 text-xs transition-all ${lane === i ? "border-emerald-500/60 bg-emerald-500/10" : "border-[var(--border)] bg-[var(--secondary)]/60"}`}>
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span>{item.name}</span>
                      <span className="font-mono text-[10px] text-emerald-500">{lane === i ? "RUNNING" : "DONE"}</span>
                    </div>
                    <p className="text-[11px] text-[var(--muted-foreground)]">{item.step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
