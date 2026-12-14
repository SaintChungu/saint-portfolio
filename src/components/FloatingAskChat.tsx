import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export function FloatingAskChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<{ q: string; a: string }[]>([
    {
      q: "What does Saint build?",
      a: "Saint builds complete full-stack web applications?from interactive React & TypeScript interfaces to Node.js APIs and PostgreSQL databases. Ask about OpsFlow, Zula SA, EISA Prep, or his stack!",
    },
  ]);

  const askQuestion = (qText: string) => {
    const clean = qText.trim();
    if (!clean) return;
    const low = clean.toLowerCase();
    let ans =
      "Saint Chungu Chiungu is a Full-Stack Software Developer based in Pretoria, South Africa, building web portals, dashboards, workflow automation, and secure APIs. Reach him via WhatsApp or saintchungujr01@gmail.com.";
    if (low.includes("opsflow")) {
      ans =
        "OpsFlow (live at opsflow-platform-beige.vercel.app) is an enterprise operations & SLA task-routing SaaS built with React, TypeScript, Express 5, Prisma, and PostgreSQL?featuring role-tailored portals, a 4-stage Kanban board, and 1-click sandbox mode.";
    } else if (low.includes("zula")) {
      ans =
        "Zula SA is a WhatsApp-native POS and multi-branch commerce operating system built with TypeScript, Node.js, and WhatsApp Cloud API?featuring 30-second catalog onboarding, live inventory deductions, and automated daily cash-up reports.";
    } else if (low.includes("eisa")) {
      ans =
        "EISA Prep is an interactive 3D spatial exam preparation platform for NQF Level 5 Project Management, built with TypeScript, CSS3 preserve-3d cards, and a Three.js WebGL core.";
    } else if (low.includes("stack") || low.includes("tech") || low.includes("skill")) {
      ans =
        "Core stack: TypeScript, React 19, Next.js, Tailwind CSS, Three.js on the frontend; Node.js, Express 5, NestJS, Prisma ORM, and PostgreSQL/MySQL on the backend.";
    }
    setMsgs((prev) => [...prev, { q: clean, a: ans }]);
    setInput("");
  };

  return (
    <>
      {open && (
        <div role="dialog" aria-label="Ask about Saint" className="fixed bottom-20 right-4 z-50 flex h-[min(34rem,calc(100svh-8rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--background)]/95 shadow-2xl backdrop-blur-2xl">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3">
            <div>
              <p className="text-sm font-semibold">Ask about Saint</p>
              <p className="text-[11px] text-[var(--muted-foreground)]">Instant answers on projects, stack &amp; availability</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full p-1.5 hover:bg-[var(--secondary)]">
              <X className="size-4" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs">
            {msgs.map((m, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="ml-auto w-fit max-w-[85%] rounded-2xl bg-[var(--primary)] px-3 py-2 text-[var(--primary-foreground)]">{m.q}</div>
                <div className="max-w-[90%] rounded-2xl bg-[var(--secondary)] px-3 py-2.5 leading-relaxed">{m.a}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-[var(--border)] px-3 pt-2">
            {["Tell me about OpsFlow", "How does Zula SA work?", "Core tech stack"].map((chip) => (
              <button key={chip} type="button" onClick={() => askQuestion(chip)} className="rounded-full border border-[var(--border)] bg-[var(--secondary)] px-2.5 py-1 text-[10px] font-medium hover:opacity-80">
                {chip}
              </button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); askQuestion(input); }} className="flex items-center gap-2 p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything about my work..." className="flex-1 rounded-full border border-[var(--border)] bg-[var(--secondary)] px-3.5 py-2 text-xs outline-none focus:border-neutral-900 dark:text-white" />
            <button type="submit" className="grid size-8 shrink-0 place-items-center rounded-full bg-neutral-900 dark:text-white text-white"><Send className="size-3.5" /></button>
          </form>
        </div>
      )}
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="fixed bottom-4 right-4 z-50 inline-flex size-12 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]/85 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.25)] backdrop-blur-2xl transition-transform hover:scale-105">
        {open ? <X className="size-4" /> : <MessageCircle className="size-4" />}
        <span className="sr-only">Ask about Saint</span>
      </button>
    </>
  );
}
