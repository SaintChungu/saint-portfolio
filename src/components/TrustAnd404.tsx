import { useState } from "react";
import { X, ShieldCheck, Cookie, Bot, Copy, Check, ArrowUpRight } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";

export function TrustModals({
  privacyTab,
  onClosePrivacy,
  agentOpen,
  onCloseAgent,
}: {
  privacyTab: "privacy" | "cookies" | null;
  onClosePrivacy: () => void;
  agentOpen: boolean;
  onCloseAgent: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const md = [
    "---",
    `title: ${PROFILE.name} ? ${PROFILE.title}`,
    `location: ${PROFILE.location}`,
    "---",
    "",
    "## About",
    PROFILE.aboutBio1,
    "",
    "## Works",
    ...PROJECTS.map((p) => `- **${p.product}** (${p.year}): ${p.summary}`),
  ].join("\n");

  return (
    <>
      {privacyTab && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                {privacyTab === "privacy" ? <ShieldCheck className="size-4 text-neutral-900 dark:text-white" /> : <Cookie className="size-4 text-neutral-900 dark:text-white" />}
                <span>{privacyTab === "privacy" ? "Privacy & Data Exchange Disclosure" : "Cookie Preferences"}</span>
              </div>
              <button type="button" onClick={onClosePrivacy} className="rounded-full p-1 hover:bg-[var(--secondary)]">
                <X className="size-4" />
              </button>
            </div>
            <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
              In compliance with POPIA and Vercel privacy standards: this static portfolio collects zero third-party tracking cookies by default. Only strictly necessary local storage (such as your light/dark theme preference) is stored in your browser. Outbound WhatsApp or email actions occur only when you explicitly initiate contact.
            </p>
            <div className="flex justify-end">
              <button type="button" onClick={onClosePrivacy} className="rounded-full bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-[var(--primary-foreground)]">
                Acknowledge
              </button>
            </div>
          </div>
        </div>
      )}

      {agentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="flex h-[min(36rem,calc(100svh-2rem))] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--background)] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
              <div className="flex items-center gap-2">
                <Bot className="size-4 text-neutral-900 dark:text-white" />
                <div>
                  <h3 className="text-sm font-semibold">Agent view</h3>
                  <p className="text-[11px] text-[var(--muted-foreground)]">This page as plain Markdown, the way an AI agent reads it.</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => { navigator.clipboard?.writeText(md); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--secondary)] px-3 py-1.5 text-xs font-medium"
                >
                  {copied ? <Check className="size-3.5 text-neutral-900 dark:text-white" /> : <Copy className="size-3.5" />}
                  {copied ? "Copied" : "Copy"}
                </button>
                <button type="button" onClick={onCloseAgent} className="rounded-full p-1.5 hover:bg-[var(--secondary)]">
                  <X className="size-4" />
                </button>
              </div>
            </div>
            <pre className="flex-1 overflow-auto whitespace-pre-wrap p-5 font-mono text-xs leading-6">{md}</pre>
          </div>
        </div>
      )}
    </>
  );
}

export function Custom404View({ onBackHome }: { onBackHome: () => void }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center space-y-5 bg-[var(--background)] text-[var(--foreground)]">
      <p className="font-mono text-xs text-[var(--muted-foreground)]">404</p>
      <h1 className="text-2xl font-medium md:text-[32px]">This page isn?t plugged in.</h1>
      <p className="max-w-md text-base leading-relaxed text-[var(--muted-foreground)]">
        The address doesn?t lead anywhere on this site. The work, the About section, and the chat are all on the home page.
      </p>
      <button type="button" onClick={onBackHome} className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-6 text-sm font-medium shadow-sm hover:bg-[var(--secondary)]">
        Back to home <ArrowUpRight className="size-4" />
      </button>
    </div>
  );
}
