import { useState } from "react";
import { Box, Send, Timer, CheckCircle2 } from "lucide-react";

export function ExperimentsSection({ dark }: { dark: boolean }) {
  const [tilt, setTilt] = useState({ x: 8, y: -10 });
  const [promptText, setPromptText] = useState("");
  const [sentNote, setSentNote] = useState("Ready to dispatch prompt...");
  const [quizChoice, setQuizChoice] = useState<number | null>(null);

  const card = `rounded-3xl border p-6 flex flex-col justify-between gap-4 transition-all ${
    dark ? "bg-zinc-900/75 border-zinc-800" : "bg-white border-zinc-200/90 shadow-xs"
  }`;

  return (
    <section id="experiments" className="space-y-6">
      <div className="space-y-1">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-500">
          Interactive Lab
        </span>
        <h2 className={`text-2xl sm:text-3xl font-bold tracking-tight ${dark ? "text-white" : "text-zinc-950"}`}>
          AI &amp; Frontend Experiments
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* 1. 3D Spatial Turntable */}
        <div className={card}>
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-400">
              <Box className="h-3.5 w-3.5" /> Spatial 3D Perspective
            </div>
            <h3 className="text-base font-bold">Interactive 3D Card Component</h3>
            <p className={`text-xs leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
              Engineered an interactive 3D perspective card using TypeScript and CSS3 preserve-3d transforms.
            </p>
          </div>
          <div
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientY - r.top) / r.height - 0.5) * -24;
              const y = ((e.clientX - r.left) / r.width - 0.5) * 24;
              setTilt({ x, y });
            }}
            onMouseLeave={() => setTilt({ x: 8, y: -10 })}
            className="h-32 flex items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500/15 to-emerald-500/15 border border-indigo-500/20 cursor-pointer"
          >
            <div
              style={{ transform: `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
              className="px-4 py-3 rounded-xl bg-zinc-950 text-white border border-zinc-700 shadow-lg transition-transform duration-150 text-center"
            >
              <p className="text-[10px] font-mono text-emerald-400">WEBGL / CSS3D</p>
              <p className="text-xs font-bold">Move Cursor to Tilt</p>
            </div>
          </div>
        </div>

        {/* 2. Glowy Chatbox Input */}
        <div className={card}>
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-500">
              <Send className="h-3.5 w-3.5" /> Generative UI
            </div>
            <h3 className="text-base font-bold">Component Library Input</h3>
            <p className={`text-xs leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
              An animated glowy chatbox input with live border focus states and instant command dispatch.
            </p>
          </div>
          <div className="space-y-2.5">
            <div className="p-[1.5px] rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500">
              <div className={`flex items-center gap-2 px-3 py-2 rounded-[14px] ${dark ? "bg-zinc-950" : "bg-white"}`}>
                <input
                  value={promptText}
                  onChange={(e) => setPromptText(e.target.value)}
                  placeholder="Ask Zula or OpsFlow..."
                  className="w-full bg-transparent text-xs outline-none"
                />
                <button
                  onClick={() => {
                    if (!promptText.trim()) return;
                    setSentNote(`Dispatched: "${promptText}"`);
                    setPromptText("");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white text-[11px] font-semibold"
                >
                  Run
                </button>
              </div>
            </div>
            <p className="text-[11px] font-mono text-zinc-500 truncate">{sentNote}</p>
          </div>
        </div>

        {/* 3. Timed Assessment */}
        <div className={card}>
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-500">
              <Timer className="h-3.5 w-3.5" /> Interactive Assessment
            </div>
            <h3 className="text-base font-bold">Developer Logic Assessment</h3>
            <p className={`text-xs leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
              Time-based technical assessment module inspired by EISA Prep spaced-repetition drills.
            </p>
          </div>
          <div className={`p-3 rounded-2xl border space-y-2 ${dark ? "bg-zinc-950 border-zinc-800" : "bg-zinc-50 border-zinc-200"}`}>
            <p className="text-[11px] font-semibold">Best HTTP status for a newly created REST resource?</p>
            <div className="flex gap-1.5">
              {["200 OK", "201 Created", "204 Empty"].map((opt, idx) => (
                <button
                  key={opt}
                  onClick={() => setQuizChoice(idx)}
                  className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-colors ${
                    quizChoice === idx
                      ? idx === 1
                        ? "bg-emerald-500 text-white border-emerald-500"
                        : "bg-rose-500 text-white border-rose-500"
                      : dark
                      ? "bg-zinc-900 border-zinc-800"
                      : "bg-white border-zinc-200"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {quizChoice !== null && (
              <p className="text-[11px] font-medium text-emerald-500 inline-flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> {quizChoice === 1 ? "Correct! 201 Created." : "Hint: Try 201 Created."}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
