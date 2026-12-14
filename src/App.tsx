import { useState, useEffect } from "react";
import {
  Home, BriefcaseBusiness, FlaskConical, UserRound, Layers, Sun, Moon,
  Shapes, Activity, BrainCog, Combine, CalendarCog, Mic, Search,
  Mail, MessageCircle, ShieldCheck, Cookie, Bot, Compass, Rows3, LayoutGrid
} from "lucide-react";
import { PROFILE, HERO_ROLES, HERO_HIGHLIGHTS, WORK_FILTERS, PROJECTS, JOURNEY } from "./data/portfolioData";
import { AvatarFollowPortrait } from "./components/HeroAvatar";
import { SectionDivider, HeroAuroraBackground, LiquidAboutButton, MetallicWorkButton, FiveDotPill } from "./components/HeroControls";
import { CylinderLanguageSection } from "./components/CylinderCarousel";
import { BentoWorkGallery } from "./components/BentoWorkGallery";
import { SkillsNetwork } from "./components/SkillsNetwork";
import { FloatingAskChat } from "./components/FloatingAskChat";
import { TrustModals, Custom404View } from "./components/TrustAnd404";

const PILLAR_ICONS = {
  shapes: Shapes,
  activity: Activity,
  brain: BrainCog,
  combine: Combine,
  calendar: CalendarCog,
  mic: Mic,
  search: Search,
  layers: Layers,
};

const NAV_ITEMS = [
  { id: "home", href: "#home", label: "Home", Icon: Home },
  { id: "work", href: "#work", label: "Work", Icon: BriefcaseBusiness },
  { id: "gallery", href: "#gallery", label: "Components", Icon: FlaskConical },
  { id: "about", href: "#about", label: "About", Icon: UserRound },
  { id: "stack", href: "#stack", label: "Stack", Icon: Layers },
];

export function App() {
  const [dark, setDark] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [roleIdx, setRoleIdx] = useState(0);
  const [highlightIdx, setHighlightIdx] = useState(1);
  const [workFilter, setWorkFilter] = useState("all");
  const [workLayout, setWorkLayout] = useState<"showcase" | "grid">("showcase");
  const [privacyTab, setPrivacyTab] = useState<"privacy" | "cookies" | null>(null);
  const [agentOpen, setAgentOpen] = useState(false);
  const [show404, setShow404] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % HERO_ROLES.length), 3400);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + 260;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= y) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (show404) {
    return <Custom404View onBackHome={() => setShow404(false)} />;
  }

  const filteredProjects = PROJECTS.filter((p) => workFilter === "all" || p.category === workFilter);
  const currentRole = HERO_ROLES[roleIdx];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] transition-colors duration-300">
      <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-40 h-20 bg-gradient-to-b from-[var(--background)]/80 to-transparent backdrop-blur-[2px]" />

      <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex items-center justify-start gap-2.5 pl-3 pr-20 sm:justify-center sm:px-20">
        <nav
          aria-label="Primary"
          className="pointer-events-auto inline-flex max-w-full flex-nowrap items-center gap-1 rounded-full border border-black/[0.08] bg-white/75 p-1 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.12)] backdrop-blur-2xl dark:border-white/15 dark:bg-zinc-900/75"
        >
          {NAV_ITEMS.map(({ id, href, label, Icon }) => {
            const isActive = activeNav === id;
            return (
              <a
                key={id}
                href={href}
                onClick={() => setActiveNav(id)}
                className={`flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-black/[0.07] font-medium text-[var(--foreground)] shadow-2xs dark:bg-white/15"
                    : "text-[var(--muted-foreground)] hover:bg-black/[0.04] hover:text-[var(--foreground)] dark:hover:bg-white/10"
                }`}
              >
                <Icon className="size-4" />
                <span className="hidden md:inline">{label}</span>
              </a>
            );
          })}
        </nav>
        <div className="pointer-events-auto">
          <FiveDotPill href={PROFILE.whatsappUrl} label="Book a Call" external compact />
        </div>
      </header>

      <div className="fixed right-5 top-5 z-50">
        <button
          type="button"
          onClick={() => setDark(!dark)}
          aria-label="Switch between light and dark mode"
          className="inline-flex size-11 items-center justify-center rounded-full border border-black/[0.08] bg-white/75 text-[var(--foreground)] shadow-[0_10px_40px_-10px_rgb(0_0_0/0.12)] backdrop-blur-2xl transition-colors hover:bg-white dark:border-white/15 dark:bg-zinc-900/75"
        >
          {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
      </div>

      <nav aria-label="Sections on this page" className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 min-[1340px]:flex">
        {NAV_ITEMS.map((s) => {
          const isActive = activeNav === s.id;
          return (
            <a
              key={s.id}
              href={s.href}
              onClick={() => setActiveNav(s.id)}
              className={`group flex items-center gap-2.5 text-xs transition-colors ${
                isActive ? "font-medium text-[var(--foreground)]" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
              }`}
            >
              <span className={`block h-[1.5px] bg-current transition-all ${isActive ? "w-9" : "w-5 group-hover:w-8"}`} />
              <span className={`transition-opacity ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>{s.label}</span>
            </a>
          );
        })}
      </nav>

      <main className="relative isolate">
        <HeroAuroraBackground dark={dark} />

        <section id="home" className="mx-auto grid min-h-svh w-full max-w-7xl items-center gap-10 px-6 pb-16 pt-28 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col items-start gap-7">
            <h1 key={roleIdx} className="text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.04] tracking-[-0.04em] vapor-in">
              <span className="block">{currentRole[0]}</span>
              <span className="block text-[var(--muted-foreground)]">{currentRole[1]}</span>
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              <LiquidAboutButton onComplete={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })} />
              <MetallicWorkButton href="#work" label="See my work" />
            </div>
          </div>

          <AvatarFollowPortrait className="mx-auto block w-60 sm:w-72 lg:w-80 dark:[filter:drop-shadow(2px_0_0_white)_drop-shadow(-2px_0_0_white)_drop-shadow(0_-2px_0_white)]" />

          <ul className="flex w-full max-w-sm flex-col gap-1 lg:justify-self-end">
            {HERO_HIGHLIGHTS.map((item, idx) => {
              const open = idx === highlightIdx;
              return (
                <li key={item.title}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onMouseEnter={() => setHighlightIdx(idx)}
                    onClick={() => setHighlightIdx(idx)}
                    className={`block min-h-10 w-full py-2 text-left text-[17px] font-medium transition-colors ${
                      open ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {item.title}
                  </button>
                  {open && <p className="pb-3 text-sm leading-relaxed text-[var(--muted-foreground)] vapor-in">{item.detail}</p>}
                </li>
              );
            })}
          </ul>
        </section>

        <CylinderLanguageSection dark={dark} />
        <div id="gallery"><BentoWorkGallery /></div>
        <section id="work" aria-labelledby="works-title" className="scroll-mt-24 overflow-x-clip px-6 md:px-10">
          <div className="mx-auto w-full max-w-[1200px]">
            <SectionDivider />
            <div className="flex flex-col gap-6 px-2 pb-12 pt-20 md:px-6 lg:pt-28">
              <h2 id="works-title" className="text-2xl font-medium leading-8 md:text-[32px] md:leading-[42px]">Works.</h2>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div role="radiogroup" aria-label="Filter works" className="flex flex-wrap gap-1 rounded-full bg-black/[0.04] p-1 dark:bg-white/[0.06]">
                  {WORK_FILTERS.map((f) => {
                    const count = PROJECTS.filter((p) => f.id === "all" || p.category === f.id).length;
                    const active = workFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setWorkFilter(f.id)}
                        className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-sm transition-colors ${
                          active ? "bg-[var(--background)] font-medium text-[var(--foreground)] shadow-2xs" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                        }`}
                      >
                        <span>{f.label}</span>
                        <span className="font-mono text-[10px] text-[var(--muted-foreground)]">{count}</span>
                      </button>
                    );
                  })}
                </div>
                <div role="radiogroup" aria-label="Layout" className="flex rounded-full bg-black/[0.04] p-1 dark:bg-white/[0.06]">
                  <button
                    type="button"
                    onClick={() => setWorkLayout("showcase")}
                    className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-sm ${workLayout === "showcase" ? "bg-[var(--background)] shadow-2xs" : "text-[var(--muted-foreground)]"}`}
                  >
                    <Rows3 className="size-3.5" /> Showcase
                  </button>
                  <button
                    type="button"
                    onClick={() => setWorkLayout("grid")}
                    className={`flex h-8 items-center gap-1.5 rounded-full px-3 text-sm ${workLayout === "grid" ? "bg-[var(--background)] shadow-2xs" : "text-[var(--muted-foreground)]"}`}
                  >
                    <LayoutGrid className="size-3.5" /> Grid
                  </button>
                </div>
              </div>
            </div>
          </div>

          {workLayout === "grid" ? (
            <div className="mx-auto w-full max-w-[1200px] px-2 pb-20 md:px-6">
              <div className="grid gap-5 md:grid-cols-3">
                {filteredProjects.map((proj) => (
                  <div key={proj.id} className="flex flex-col justify-between rounded-[24px] bg-[var(--secondary)] p-6">
                    <div>
                      <span className="font-mono text-[11px] text-[var(--muted-foreground)]">{proj.market} ? {proj.year}</span>
                      <h3 className="mt-2 text-lg font-semibold">{proj.product}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--muted-foreground)]">{proj.summary}</p>
                    </div>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {proj.stack.map((s) => (
                        <span key={s} className="rounded-md bg-[var(--background)] px-2 py-0.5 font-mono text-[10px]">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            filteredProjects.map((proj) => {
              const liveUrl = proj.id === "opsflow" ? "https://vercel.app" : "https://github.com";
              return (
                <article key={proj.id} aria-labelledby={`showcase-${proj.id}`}>
                  <div className="mx-auto w-full max-w-[1200px]">
                    <SectionDivider />
                    <header className="px-2 pb-8 pt-20 font-medium md:px-6 lg:pt-28">
                      <h3 id={`showcase-${proj.id}`} className="text-2xl leading-8 md:text-[32px] md:leading-[42px]">
                        {proj.titleLines[0]} <br className="hidden lg:block" />
                        {proj.titleLines[1]}
                      </h3>
                      <ul className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-[var(--muted-foreground)]">
                        {proj.tags.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                    </header>
                  </div>

                  <div className="mx-auto w-full max-w-[1200px] px-2 py-8 md:px-6">
                    <div className="flex flex-col gap-4">
                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,599fr)_minmax(0,527fr)]">
                        <div className={`relative flex flex-col justify-between gap-7 overflow-clip rounded-[24px] bg-gradient-to-br ${proj.accentBg} pb-7 lg:min-h-[490px]`}>
                          <div className="relative ml-6 rounded-bl-[20px] bg-[var(--secondary)] p-5 shadow-xl">
                            <div className="rounded-[20px] bg-neutral-950 p-5 text-white">
                              <div className="flex items-center justify-between font-mono text-[11px] text-zinc-400">
                                <span>{proj.product}</span>
                                <span className="text-zinc-300">PRODUCTION READY</span>
                              </div>
                              <div className="mt-4 flex flex-wrap gap-1.5">
                                {proj.stack.map((tech) => (
                                  <span key={tech} className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-200">{tech}</span>
                                ))}
                              </div>
                            </div>
                            <div className="mt-4 flex items-center gap-2 pt-3">
                              <p className="flex h-9 flex-1 items-center truncate rounded-lg bg-[var(--background)] px-3 text-xs text-[var(--muted-foreground)] shadow-2xs">
                                <span className="truncate">{proj.prompt}</span>
                              </p>
                              <span aria-hidden="true" className="flex h-9 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--background)] shadow-2xs">
                                <span className="size-3.5 animate-spin rounded-full border-2 border-[var(--foreground)] border-t-transparent" />
                              </span>
                            </div>
                          </div>
                          <div className="relative flex flex-col gap-2 px-7 leading-[22px]">
                            <p className="text-base font-semibold text-white/90">{proj.product}</p>
                            <p className="flex justify-between gap-4 text-sm text-white/75">
                              <span>{proj.market}</span>
                              <span>Year: {proj.year}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col justify-between gap-10 rounded-[24px] bg-[var(--secondary)] px-6 py-10">
                          <p className="rounded-[28px] bg-[var(--background)] px-6 py-12 text-base leading-6 shadow-2xs">{proj.summary}</p>
                          <div className="flex flex-col items-end gap-4 text-[15px] leading-[22px]">
                            <p className="w-full text-[var(--muted-foreground)]">Role: {proj.role}</p>
                            <p className="w-full">{proj.outcome}</p>
                            <FiveDotPill href={liveUrl} label={proj.id === "opsflow" ? "Live App" : "View Repository"} external />
                          </div>
                        </div>
                      </div>

                      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {proj.pillars.map((pillar) => {
                          const Icon = PILLAR_ICONS[pillar.icon];
                          return (
                            <li key={pillar.title} className="group/card flex flex-col gap-14 rounded-[24px] bg-[var(--secondary)] px-6 py-9 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--background)] hover:shadow-lg">
                              <Icon className="size-6 text-[var(--muted-foreground)] transition-transform duration-300 group-hover/card:-rotate-6 group-hover/card:scale-110 group-hover/card:text-[var(--foreground)]" />
                              <div className="flex flex-col gap-2 leading-[22px]">
                                <h4 className="text-base font-medium text-[var(--muted-foreground)] transition-colors group-hover/card:text-[var(--foreground)]">{pillar.title}</h4>
                                <p className="text-sm">{pillar.body}</p>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </section>
        <section id="about" aria-labelledby="about-title" className="overflow-x-clip px-6 md:px-10">
          <div className="mx-auto w-full max-w-[1200px]">
            <SectionDivider />
            <div className="px-2 pb-8 pt-20 md:px-6 lg:pt-28">
              <h2 id="about-title" className="text-2xl font-medium leading-8 md:text-[32px] md:leading-[42px]">About &amp; Architecture</h2>
            </div>
          </div>

          <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-12 px-2 pb-20 pt-8 md:px-6">
            <div className="flex flex-col gap-3">
              <p className="text-xl text-[var(--muted-foreground)]">{PROFILE.location}</p>
              <h3 className="text-2xl font-medium leading-snug md:text-[32px]">{PROFILE.aboutHeadline}</h3>
              <div className="mt-2 space-y-3 text-base leading-7 text-foreground/80">
                <p>{PROFILE.aboutBio1}</p>
                <p>{PROFILE.aboutBio2}</p>
              </div>
            </div>

            <div className="flex flex-col gap-8">
              <h3 className="text-2xl font-medium text-foreground/85">Journey</h3>
              <ul className="space-y-1">
                {JOURNEY.map((j) => (
                  <li key={j.role} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 rounded-xl px-3 py-3 text-xs text-[var(--muted-foreground)] transition-colors hover:bg-[var(--secondary)] lg:grid-cols-[40%_28%_minmax(0,1fr)_80px]">
                    <span className="col-span-2 text-sm font-medium text-foreground lg:col-span-1">{j.role}</span>
                    <span className="col-span-2 lg:col-span-1">{j.org}</span>
                    <span>{j.place}</span>
                    <span className="font-mono">{j.period}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div id="stack" className="flex scroll-mt-24 flex-col gap-6 pt-6">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-medium text-foreground/85">My Stack Constellation</h3>
                <span className="font-mono text-xs text-[var(--muted-foreground)]">Drag 3D sphere to rotate</span>
              </div>
              <SkillsNetwork dark={dark} />
            </div>
          </div>
        </section>
      </main>

      <footer className="overflow-clip px-6 md:px-10">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-20 pt-20">
          <SectionDivider />
          <figure className="flex w-full max-w-[360px] flex-col items-center gap-3 text-center font-hand text-[34px] leading-8 text-foreground">
            <blockquote>
              <p>?Design is not just what it looks like and feels like.<br />Design is how it works?</p>
            </blockquote>
            <figcaption className="flex items-center justify-center gap-2 font-sans text-sm text-[var(--muted-foreground)]">
              <span aria-hidden="true" className="h-[1.5px] w-3.5 bg-current" />
              <span>{PROFILE.quoteAuthor}</span>
            </figcaption>
          </figure>

          <div className="flex w-full flex-col items-center gap-8 px-2 md:px-6">
            <div className="flex w-full flex-wrap items-start justify-between gap-10 py-8">
              <div>
                <p className="text-sm font-bold">{PROFILE.name}</p>
                <p className="text-xs text-[var(--muted-foreground)]">{PROFILE.title} ? {PROFILE.location}</p>
              </div>
              <div className="flex gap-12">
                <nav aria-label="Menu" className="flex flex-col gap-4">
                  <p className="text-sm font-medium text-[var(--muted-foreground)]">Menu</p>
                  <ul className="flex flex-col gap-2 text-sm">
                    <li><a href="#home" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Home page</a></li>
                    <li><a href="#work" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Works</a></li>
                    <li><a href="#about" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">About me</a></li>
                    <li><a href="#stack" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Stack</a></li>
                  </ul>
                </nav>
                <nav aria-label="Contact" className="flex flex-col gap-4">
                  <p className="text-sm font-medium text-[var(--muted-foreground)]">Contact</p>
                  <ul className="flex flex-col gap-2 text-sm">
                    <li><a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"><Mail className="size-3.5" /> Email</a></li>
                    <li><a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-[var(--muted-foreground)] hover:text-[var(--foreground)]"><MessageCircle className="size-3.5" /> WhatsApp</a></li>
                    <li><a href="https://github.com" target="_blank" rel="noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">GitHub</a></li>
                  </ul>
                </nav>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-[var(--muted-foreground)]">
              <span>Designed and built by {PROFILE.shortName}</span>
              <button type="button" onClick={() => setAgentOpen(true)} title="View as AI agent" className="inline-flex items-center gap-1 hover:text-[var(--foreground)]">
                <Bot className="size-3.5" /> Agent view
              </button>
              <button type="button" onClick={() => setPrivacyTab("privacy")} className="inline-flex items-center gap-1 hover:text-[var(--foreground)]">
                <ShieldCheck className="size-3.5" /> Privacy
              </button>
              <button type="button" onClick={() => setPrivacyTab("cookies")} className="inline-flex items-center gap-1 hover:text-[var(--foreground)]">
                <Cookie className="size-3.5" /> Cookies
              </button>
              <button type="button" onClick={() => setShow404(true)} className="inline-flex items-center gap-1 hover:text-[var(--foreground)]">
                <Compass className="size-3.5" /> 404 Page
              </button>
            </div>

            <p aria-hidden="true" className="pointer-events-none select-none whitespace-nowrap text-center text-[min(560px,34vw)] font-extrabold leading-[0.68] tracking-[-0.0575em] text-[#9b9b9b] opacity-[0.07]">
              saint
            </p>
          </div>
        </div>
      </footer>

      <FloatingAskChat />
      <TrustModals
        privacyTab={privacyTab}
        onClosePrivacy={() => setPrivacyTab(null)}
        agentOpen={agentOpen}
        onCloseAgent={() => setAgentOpen(false)}
      />
    </div>
  );
}

export default App;
