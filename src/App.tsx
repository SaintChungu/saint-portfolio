import { ArrowUpRight, Terminal, ShieldCheck, Layers } from 'lucide-react';

const STACK = [
  {
    category: 'Languages & Frameworks',
    items: 'TypeScript · JavaScript · Python · Kotlin · C++ · Node.js · Express 5 · NestJS · React · Vite · Tailwind CSS',
  },
  {
    category: 'APIs & Systems',
    items: 'RESTful APIs · Role-Based Access Control (RBAC) · Zod Validation · Android Mobile · Multi-Portal SaaS Architecture',
  },
  {
    category: 'Data & Storage',
    items: 'PostgreSQL · MySQL · Prisma ORM · Supabase · Relational Schema Design · Immutable Audit Logging',
  },
  {
    category: 'Security & Operations',
    items: 'JWT Auth · bcryptjs · Helmet · OWASP Practices · Penetration Testing Fundamentals · Linux · Git · Render & Vercel',
  },
];

const PROJECTS = [
  {
    name: 'OpsFlow',
    tag: 'Flagship Production SaaS',
    description:
      'Enterprise B2B operations, SLA task routing, and governance platform. Features role-tailored portals (Admin, Manager, Specialist), a 4-stage Kanban board with automatic overdue SLA detection, and a POPIA-aligned PostgreSQL audit ledger.',
    stack: 'TypeScript · Node.js · Express 5 · Prisma · PostgreSQL · React · Tailwind CSS',
    liveUrl: 'https://vercel.app',
    repoUrl: 'https://github.com',
  },
];

const WHATSAPP_URL = 'https://wa.me';

function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.758.458 3.475 1.328 4.988L2 22l5.188-1.359a9.926 9.926 0 0 0 4.843 1.258h.004c5.515 0 9.969-4.454 9.969-9.969A9.935 9.935 0 0 0 19.08 4.92 9.903 9.903 0 0 0 12.031 2Zm5.821 14.139c-.246.693-1.434 1.326-1.992 1.408-.508.076-1.152.108-1.859-.117-.429-.136-.98-.318-1.686-.623-2.969-1.281-4.908-4.27-5.056-4.468-.148-.197-1.207-1.606-1.207-3.063 0-1.457.764-2.173 1.035-2.469.271-.296.592-.37.789-.37.197 0 .395.002.567.01.182.009.426-.069.666.508.246.592.838 2.049.912 2.197.074.148.123.321.025.518-.099.197-.148.321-.296.493-.148.173-.311.386-.444.518-.148.148-.302.309-.13.605.173.296.767 1.265 1.647 2.049 1.132 1.009 2.086 1.321 2.382 1.469.296.148.469.123.642-.074.173-.197.74-.864.938-1.16.197-.296.395-.247.666-.148.271.099 1.727.815 2.023.963.296.148.493.222.567.345.074.124.074.716-.172 1.409Z" />
    </svg>
  );
}

function GitHubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

function GmailIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4.2-8 5-8-5V6l8 5 8-5v2.2Z" />
    </svg>
  );
}

export function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      <header className="max-w-4xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-tight text-zinc-950">
          saint<span className="text-zinc-400">.</span>dev
        </span>
        <nav className="flex items-center gap-5 text-xs font-medium text-zinc-500">
          <a href="#work" className="hover:text-zinc-950 transition-colors">
            Projects
          </a>
          <a href="#stack" className="hover:text-zinc-950 transition-colors">
            Stack
          </a>
          <a
            href="#contact"
            className="text-zinc-950 font-semibold hover:text-zinc-600 transition-colors"
          >
            Get in touch
          </a>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 space-y-20">
        {/* Hero Section: Large Left Image with Transparent Effect */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-8 sm:gap-10">
            <div className="shrink-0 mx-auto sm:mx-0 relative">
              <div className="relative h-52 w-44 sm:h-64 sm:w-56 overflow-visible">
                <div className="absolute inset-4 bg-gradient-to-tr from-emerald-500/15 via-sky-500/15 to-zinc-400/15 blur-2xl rounded-full -z-10" />
                <img
                  src="/avatar.png"
                  alt="Saint Chungu Chiungu"
                  className="h-full w-full object-contain object-bottom mix-blend-multiply drop-shadow-md [mask-image:linear-gradient(to_bottom,black_80%,transparent_100%)]"
                />
              </div>
            </div>

            <div className="space-y-4 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/70 border border-zinc-300/70 text-xs font-medium text-zinc-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                Open to Software Engineering Roles • Gauteng / Remote
              </div>

              <div className="space-y-1.5">
                <p className="text-sm font-medium text-zinc-500">Hi there 👋, I&apos;m</p>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950">
                  Saint Chungu Chiungu
                </h1>
                <p className="text-base sm:text-lg font-medium text-zinc-600 pt-1">
                  Full-Stack Software Engineer · IT Operations &amp; Security
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-[15px] sm:text-base text-zinc-600 leading-relaxed max-w-3xl">
            <p>
              I&apos;m a software engineer based in Pretoria, South Africa, building reliable web
              platforms, secure REST APIs, and SLA-driven operational systems. My background spans
              hands-on IT support, project delivery, and cybersecurity—so I care deeply about how
              software behaves in real organizations, not just in a local demo.
            </p>
            <p>
              What I enjoy most is designing clean data models and access rules before writing code:
              mapping permissions, enforcing validation at the boundary, and shipping software that
              stays readable, auditable, and resilient under real-world pressure.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="https://vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors"
            >
              Launch Live Flagship App
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#25D366]/40 hover:bg-[#25D366]/10 text-zinc-800 text-xs font-semibold transition-colors"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp
            </a>

            <a
              href="https://github.com/SaintChungu"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-zinc-300 hover:bg-zinc-100 text-zinc-800 text-xs font-semibold transition-colors"
            >
              <GitHubIcon className="h-4 w-4 text-[#181717]" />
              GitHub
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#0A66C2]/30 hover:bg-[#0A66C2]/10 text-zinc-800 text-xs font-semibold transition-colors"
            >
              <LinkedInIcon className="h-4 w-4 text-[#0A66C2]" />
              LinkedIn
            </a>

            <a
              href="mailto:saintchungujr01@gmail.com"          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#EA4335]/30 hover:bg-[#EA4335]/10 text-zinc-800 text-xs font-semibold transition-colors"
>

saintchungujr01@gmail.com

{/* Projects Section */}
Selected Engineering Work

More builds in progress
{PROJECTS.map((project) => (






{project.name}

{project.tag}

Source 


Live App 


{project.description}
{project.stack}
))}
{/* Stack Section */}
What I Work With

{STACK.map((group) => (

{group.category}
{group.items}
))}
{/* Get In Touch Section with Scannable WhatsApp QR & Colored Socials */}
Get In Touch

Let's build something reliable together.
Available for software engineering roles, backend/API architecture, and consulting.
Scan the QR code with your WhatsApp camera or reach out through any channel below.
WhatsApp
GitHub
LinkedIn
Email


Saint Chiungu
Scan with WhatsApp camera
Message Directly


{/* Footer */}



Saint Chungu Chiungu • Gauteng, South Africa




WhatsApp



GitHub



LinkedIn



Email





);
}
export default App;
