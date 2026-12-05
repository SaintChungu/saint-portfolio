import { ArrowUpRight, Mail, Terminal, MessageCircle, Code2, Briefcase, ShieldCheck, Layers } from 'lucide-react';

const STACK = [
  {
    category: 'Languages & Frameworks',
    items: 'TypeScript • JavaScript • Python • Kotlin • C++ • Node.js • Express 5 • NestJS • React • Vite • Tailwind CSS • Three.js (WebGL)',
  },
  {
    category: 'APIs & Systems',
    items: 'RESTful APIs • Role-Based Access Control (RBAC) • Zod Validation • Android Mobile • Multi-Portal SaaS Architecture • Spatial 3D UI',
  },
  {
    category: 'Data & Storage',
    items: 'PostgreSQL • MySQL • Prisma ORM • Supabase • Relational Schema Design • Immutable Audit Logging',
  },
  {
    category: 'Security & Operations',
    items: 'JWT Auth • bcryptjs • Helmet • TLS/SSL & HTTP Header Auditing • POPIA & PCI-DSS Readiness • OWASP Practices • Linux • Git • Render & Vercel',
  },
];

const PROJECTS = [
  {
    name: 'OpsFlow',
    tag: 'Enterprise Operations SaaS',
    description:
      'Enterprise B2B operations, SLA task routing, and governance platform. Features role-tailored portals (Admin, Manager, Specialist), a 4-stage Kanban board with automatic overdue SLA detection, 1-click sandbox mode, and a POPIA-aligned PostgreSQL audit ledger.',
    stack: 'TypeScript • Node.js • Express 5 • Prisma • PostgreSQL • React • Tailwind CSS',
    liveUrl: 'https://vercel.app',
    repoUrl: 'https://github.com',
  },
  {
    name: 'SentinelOps',
    tag: 'Cybersecurity & Compliance Platform',
    description:
      'Dual-lens revenue-risk security auditor, live TLS/SSL certificate and HTTP security header inspector, POPIA & PCI-DSS readiness engine, and stack-specific remediation patch generator with executive PDF/Markdown reporting.',
    stack: 'TypeScript • React • Vite • Node.js • Express • TLS/Crypto Inspection • Security Auditing',
    liveUrl: 'https://vercel.app',
    repoUrl: 'https://github.com',
  },
  {
    name: 'EISA Prep',
    tag: '3D Spatial EdTech Platform',
    description:
      'Interactive 3D spatial exam preparation platform for Services SETA / QCTO SAQA 101869 NQF Level 5 Project Manager certification. Built with a real-time Three.js WebGL telemetry core, CSS3 3D perspective physics, 20 study modules, spaced-repetition drills, and Paper 1 & 2 mock exams.',
    stack: 'HTML5 • CSS3 (preserve-3d) • Vanilla JavaScript • Three.js (WebGL) • Glassmorphic UI',
    liveUrl: 'https://vercel.app',
    repoUrl: 'https://github.com',
  },
];

const WHATSAPP_URL = ['https:', '', 'wa.me', 'qr', '77ZIHTQJN3TQL1'].join('/');

export function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      <header className="max-w-3xl mx-auto px-6 pt-10 pb-6 flex items-center justify-between">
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
            href="mailto:saintchungujr01@gmail.com"
            className="text-zinc-950 font-semibold hover:text-zinc-600 transition-colors"
          >
            Get in touch
          </a>
        </nav>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-6 space-y-14">
        <section className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-200/70 border border-zinc-300/70 text-xs font-medium text-zinc-700">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
            Open to Software Engineering Roles • Gauteng / Remote
          </div>
          <div className="flex flex-col sm:flex-row-reverse sm:items-center justify-end gap-5 sm:gap-7">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <p className="text-sm font-medium text-zinc-500">Hi there, I&apos;m</p>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950">
                  Saint Chungu Chiungu
                </h1>
                <p className="text-base sm:text-lg font-medium text-zinc-600 pt-1">
                  Full-Stack Software Engineer • IT Operations &amp; Security
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <div className="relative h-44 w-36 sm:h-52 sm:w-44 rounded-3xl overflow-hidden bg-zinc-200/60 ring-1 ring-zinc-300/80 shadow-sm">
                <img
                  src="/avatar.png"
                  alt="Saint Chungu Chiungu"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          <div className="space-y-4 text-[15px] sm:text-base text-zinc-600 leading-relaxed max-w-2xl">
            <p>
              Full-Stack Software Engineer based in Pretoria, South Africa, building complete web applications from front-end interfaces to back-end systems and databases. With a background in software development, project delivery, and cybersecurity, I build business portals, security auditing tools, workflow automation platforms, and interactive web applications that keep daily operations running smoothly.
            </p>
            <p>
              My approach centers on clean code structure, organizing data cleanly, and defining clear user permissions. Beyond building new features, I review existing codebases to manage updates, handle ongoing maintenance, and identify security vulnerabilities—delivering reliable, easy-to-maintain software built for real-world business pressure.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold transition-colors"
            >
              Explore 3 Live Apps
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-800 text-xs font-semibold transition-colors"
            >
              <Code2 className="h-4 w-4 text-[#181717]" />
              GitHub
            </a>
            <a
              href="mailto:saintchungujr01@gmail.com"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-zinc-200 hover:border-zinc-400 text-zinc-800 text-xs font-semibold transition-colors"
            >
              <Mail className="h-4 w-4 text-[#EA4335]" />
              saintchungujr01@gmail.com
            </a>
          </div>
        </section>
        <section id="work" className="space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              Selected Engineering Work
            </h2>
            <span className="text-xs text-zinc-500">3 Live Production Builds</span>
          </div>

          <div className="space-y-4">
            {PROJECTS.map((project) => (
              <div
                key={project.name}
                className="bg-white p-6 rounded-2xl border border-zinc-200/90 hover:border-zinc-400 transition-colors space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <div className="h-8 w-8 rounded-lg bg-zinc-100 text-zinc-800 flex items-center justify-center">
                      <Layers className="h-4 w-4" />
                    </div>
                    <h3 className="text-lg font-bold text-zinc-950">{project.name}</h3>
                    <span className="px-2.5 py-0.5 text-[11px] font-semibold rounded-full bg-zinc-100 text-zinc-700 border border-zinc-200">
                      {project.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-semibold">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-600 hover:text-zinc-950 inline-flex items-center gap-1"
                    >
                      Source <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-zinc-950 hover:text-zinc-600 inline-flex items-center gap-1 underline underline-offset-4"
                    >
                      Live App <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <p className="text-sm text-zinc-600 leading-relaxed">{project.description}</p>

                <p className="text-xs font-medium text-zinc-400 pt-1">{project.stack}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="stack" className="space-y-6">
          <div className="border-b border-zinc-200 pb-3 flex items-center gap-2">
            <Terminal className="h-4 w-4 text-zinc-500" />
            <h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">
              What I Work With
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {STACK.map((group) => (
              <div
                key={group.category}
                className="bg-white p-5 rounded-2xl border border-zinc-200/80 space-y-2"
              >
                <h3 className="text-xs font-bold text-zinc-950">{group.category}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed">{group.items}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="space-y-6">
          <div className="border-b border-zinc-200 pb-3"><h2 className="text-sm font-bold uppercase tracking-wider text-zinc-900">Get In Touch</h2></div>
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200/90 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-md">
              <h3 className="text-xl font-bold text-zinc-950">Let us build something reliable together.</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">Available for software engineering roles, backend/API architecture, and consulting. Scan the QR code with WhatsApp or message me directly.</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold transition-colors"><MessageCircle className="h-4 w-4" />Chat on WhatsApp</a>
            </div>
            <div className="shrink-0 flex flex-col items-center p-4 rounded-2xl bg-[#F8F9FA] border border-[#25D366]/40 text-center w-52">
              <div className="bg-white p-2 rounded-xl border border-zinc-200"><img src="/whatsapp-qr.png" alt="WhatsApp QR" className="h-36 w-36 object-contain" /></div>
              <p className="mt-2.5 text-xs font-bold text-zinc-950">Saint Chiungu</p>
              <p className="text-[11px] text-zinc-500">Scan with WhatsApp camera</p>
            </div>
          </div>
        </section>

        <footer className="border-t border-zinc-200 pt-8 pb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span>Saint Chungu Chiungu • Gauteng, South Africa</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950 inline-flex items-center gap-1"
            >
              <Code2 className="h-4 w-4 text-[#181717]" /> GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-950 inline-flex items-center gap-1"
            >
              <Briefcase className="h-4 w-4 text-[#0A66C2]" /> LinkedIn
            </a>
            <a href="mailto:saintchungujr01@gmail.com" className="hover:text-zinc-950">
              Email
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
