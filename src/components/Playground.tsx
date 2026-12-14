import { useState, useEffect } from "react";
import { Printer, RefreshCw, Check, Copy, Sparkles, Activity } from "lucide-react";

export function MicroComponentPlayground({ dark }: { dark: boolean }) {
  const [printed, setPrinted] = useState(true);
  const [liquid, setLiquid] = useState(78);
  const [otp, setOtp] = useState("482 910");
  const [copied, setCopied] = useState(false);
  const [ptIdx, setPtIdx] = useState(4);
  const [cIdx, setCIdx] = useState(3);
  const [lane, setLane] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setLane((s) => (s + 1) % 3), 1800);
    return () => clearInterval(t);
  }, []);

  const box = `rounded-3xl border p-5 flex flex-col justify-between transition-all ${
    dark ? "bg-zinc-900/75 border-zinc-800" : "bg-white border-zinc-200/90 shadow-xs"
  }`;
  const inner = `rounded-2xl p-3 border ${dark ? "bg-zinc-950 border-zinc-800" : "bg-zinc-50 border-zinc-200"}`;
  const pts = [
    { d: "Mon", v: 42, y: 66 },
    { d: "Tue", v: 58, y: 52 },
    { d: "Wed", v: 51, y: 58 },
    { d: "Thu", v: 76, y: 34 },
    { d: "Fri", v: 94, y: 16 },
  ];
  const candles = [
    { t: "09h", h: 32, up: true, v: "R1,420" },
    { t: "11h", h: 46, up: true, v: "R2,890" },
    { t: "13h", h: 26, up: false, v: "R1,950" },
    { t: "15h", h: 52, up: true, v: "R4,180" },
    { t: "17h", h: 38, up: true, v: "R3,640" },
  ];

  return (
    <section className="space-y-6">
      <div className="max-w-3xl space-y-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-500">
          <Sparkles className="h-3.5 w-3.5" /> Interactive UI Craft
        </span>
        <h2 className={`text-xl sm:text-2xl font-bold tracking-tight ${dark ? "text-white" : "text-zinc-950"}`}>
          Designed components and products directly rooted in user discovery, bridging raw customer insights with intuitive UI/UX and core functional requirements.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className={box}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold">Receipt Printer</span>
            <button
              onClick={() => { setPrinted(false); setTimeout(() => setPrinted(true), 120); }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-zinc-200/70 dark:bg-zinc-800"
            >
              <Printer className="h-3 w-3" /> Print
            </button>
          </div>
          <div className={`${inner} overflow-hidden`}>
            <div className={`rounded-xl p-3 font-mono text-[11px] transition-all duration-500 ${printed ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0"} ${dark ? "bg-zinc-900 text-zinc-200" : "bg-white text-zinc-800 shadow-2xs"}`}>
              <div className="flex justify-between font-bold border-b border-dashed pb-1 mb-1 border-zinc-400/40">
                <span>ZULA POS #402</span><span className="text-emerald-500">PAID</span>
              </div>
              <div className="flex justify-between"><span>2x Full Kota</span><span>R90.00</span></div>
              <div className="flex justify-between"><span>1x 2L Coke</span><span>R28.00</span></div>
              <div className="flex justify-between font-bold pt-1 mt-1 border-t border-dashed border-zinc-400/40">
                <span>TOTAL</span><span>R118.00</span>
              </div>
            </div>
          </div>
        </div>

        <div className={box}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold">Liquid Gauge</span>
            <div className="flex gap-1">
              {[45, 78, 96].map((v) => (
                <button key={v} onClick={() => setLiquid(v)} className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${liquid === v ? "bg-emerald-500 text-white" : "bg-zinc-200/70 dark:bg-zinc-800"}`}>{v}%</button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-center py-1">
            <div className={`relative h-28 w-28 rounded-full border-2 overflow-hidden flex items-center justify-center ${dark ? "border-zinc-700 bg-zinc-950" : "border-zinc-200 bg-zinc-50"}`}>
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-emerald-600 to-teal-400 transition-all duration-500" style={{ height: `${liquid}%` }} />
              <span className={`relative z-10 text-lg font-extrabold ${liquid > 52 ? "text-white" : ""}`}>{liquid}%</span>
            </div>
          </div>
        </div>

        <div className={box}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold">OTP Vault</span>
            <button onClick={() => { setOtp(`${Math.floor(100 + Math.random() * 900)} ${Math.floor(100 + Math.random() * 900)}`); setCopied(false); }} className="p-1.5 rounded-full bg-zinc-200/70 dark:bg-zinc-800">
              <RefreshCw className="h-3 w-3" />
            </button>
          </div>
          <div className={`${inner} flex flex-col items-center gap-2.5 py-4`}>
            <span className="font-mono text-2xl font-bold tracking-widest">{otp}</span>
            <button
              onClick={() => { navigator.clipboard?.writeText(otp.replace(" ", "")); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-zinc-900 text-white dark:bg-white dark:text-zinc-950"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
              {copied ? "Copied" : "Copy Token"}
            </button>
          </div>
        </div>

        <div className={box}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold">Line Forecast Chart</span>
            <span className="text-[11px] font-semibold text-emerald-500">{pts[ptIdx].d}: +{pts[ptIdx].v}%</span>
          </div>
          <div className={inner}>
            <svg viewBox="0 0 220 80" className="w-full h-24 overflow-visible">
              <polyline fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" points="10,66 60,52 110,58 160,34 210,16" />
              {pts.map((p, i) => (
                <circle key={p.d} cx={10 + i * 50} cy={p.y} r={ptIdx === i ? 5 : 3.5} fill={ptIdx === i ? "#10b981" : dark ? "#18181b" : "#fff"} stroke="#10b981" strokeWidth="2" className="cursor-pointer" onMouseEnter={() => setPtIdx(i)} />
              ))}
            </svg>
          </div>
        </div>

        <div className={box}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold">Candlestick</span>
            <span className="text-[11px] font-mono font-semibold text-indigo-400">{candles[cIdx].t} ? {candles[cIdx].v}</span>
          </div>
          <div className={`${inner} h-30 flex items-center justify-around`}>
            {candles.map((c, i) => (
              <button key={c.t} onMouseEnter={() => setCIdx(i)} onClick={() => setCIdx(i)} className="flex flex-col items-center gap-1">
                <div className="w-0.5 h-3 bg-zinc-400/50" />
                <div style={{ height: `${c.h}px` }} className={`w-3.5 rounded-sm ${c.up ? "bg-emerald-500" : "bg-rose-500"}`} />
                <div className="w-0.5 h-3 bg-zinc-400/50" />
              </button>
            ))}
          </div>
        </div>

        <div className={box}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold">Agent Lanes</span>
            <Activity className="h-3.5 w-3.5 text-emerald-500 animate-pulse" />
          </div>
          <div className="space-y-2">
            {["Parse Intent & Basket", "Validate Stock & Split", "Dispatch Staff Push"].map((s, i) => (
              <div key={s} className={`px-3 py-2 rounded-xl border text-[11px] flex justify-between ${lane === i ? "border-emerald-500/70 bg-emerald-500/10 text-emerald-500 font-semibold" : dark ? "border-zinc-800 bg-zinc-950 text-zinc-400" : "border-zinc-200 bg-zinc-50 text-zinc-600"}`}>
                <span>{s}</span><span className="font-mono text-[10px]">{lane === i ? "ACTIVE" : "READY"}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
