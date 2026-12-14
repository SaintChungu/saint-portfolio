export interface ProjectPillar {
  icon: "shapes" | "activity" | "brain" | "combine" | "calendar" | "mic" | "search" | "layers";
  title: string;
  body: string;
}

export interface ProjectItem {
  id: string;
  titleLines: string[];
  tags: string[];
  category: "ai" | "saas" | "website";
  product: string;
  market: string;
  year: string;
  prompt: string;
  summary: string;
  role: string;
  outcome: string;
  stack: string[];
  accentBg: string;
  pillars: ProjectPillar[];
}

export const PROFILE = {
  brand: "saint",
  domain: "saint.dev",
  name: "Saint Chungu Chiungu",
  shortName: "Saint Chiungu",
  title: "Full-Stack Software Developer",
  location: "Pretoria, Gauteng ? South Africa",
  email: "saintchungujr01@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  whatsappUrl: ["https:", "", "wa.me", "qr", "77ZIHTQJN3TQL1"].join("/"),
  aboutHeadline: "I build full-stack web apps, craft clean interfaces, and ship reliable APIs.",
  aboutBio1:
    "I'm Saint Chungu Chiungu, a Full-Stack Software Developer based in Pretoria, South Africa. I design intuitive user interfaces and build the complete frontend and backend systems behind them?from responsive React and TypeScript screens to Node.js APIs and PostgreSQL databases.",
  aboutBio2:
    "My work focuses on clarity, speed, and visual polish: turning complex business workflows into approachable, tactile web products backed by clean schemas and deterministic state flows.",
  quote: "Design is not just what it looks like and feels like.\nDesign is how it works",
  quoteAuthor: "Steve Jobs",
};

export const HERO_ROLES: [string, string][] = [
  ["Full-Stack", "Developer"],
  ["Frontend UI", "Craftsman"],
  ["Backend API", "Architect"],
  ["TypeScript", "App Builder"],
];

export const HERO_HIGHLIGHTS = [
  {
    title: "Hi, I?m Saint",
    detail:
      "Full-Stack Software Developer based in Pretoria | Shipping user-centric web products end to end from interface design to backend APIs.",
  },
  {
    title: "I design and build interfaces",
    detail:
      "Craft responsive React and TypeScript applications from the pulse of real user workflows to crisp, tactile micro-interactions.",
  },
  {
    title: "Frontend and backend engineering",
    detail:
      "User interface design, component architecture, Node.js & Express APIs, and PostgreSQL databases built to scale cleanly.",
  },
];

export const CYLINDER_LANGUAGES = [
  { name: "TypeScript", code: "TS", color: "#3178C6", sub: "Strict Typed Full-Stack" },
  { name: "React 19", code: "?", color: "#087EA4", sub: "Component Architecture" },
  { name: "Node.js", code: "JS", color: "#339933", sub: "Event-Driven Runtime" },
  { name: "PostgreSQL", code: "PG", color: "#4169E1", sub: "Relational Data Layer" },
  { name: "Next.js", code: "NX", color: "#171717", sub: "Full-Stack Web Apps" },
  { name: "Tailwind CSS", code: "TW", color: "#06B6D4", sub: "Design Token Systems" },
  { name: "Prisma ORM", code: "PR", color: "#6366F1", sub: "Type-Safe Queries" },
  { name: "Three.js", code: "3D", color: "#F59E0B", sub: "WebGL Spatial UI" },
];

export const WORK_FILTERS = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI and Agentics" },
  { id: "saas", label: "SaaS & Systems" },
  { id: "website", label: "3D & Web" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "zula",
    titleLines: ["Zula SA. A WhatsApp-native POS", "and commerce OS that runs in chat."],
    tags: ["#AIandAgentics", "#SaaS", "#DesignSystem"],
    category: "ai",
    product: "Zula SA Commerce OS",
    market: "Retail & Hospitality",
    year: "2026",
    prompt: "Order 2x Full House Kota + 2L Coke for pickup at Branch 1...",
    summary:
      "I designed and built a zero-app conversational POS and multi-branch commerce operating system on WhatsApp for South African retail stores, food vendors, and service businesses.",
    role: "Full-Stack Software Developer",
    outcome: "30-second catalog onboarding, live inventory countdowns, and automated cash-up ledgers.",
    stack: ["TypeScript", "Node.js", "Express", "WhatsApp Cloud API", "State Machines", "REST APIs"],
    accentBg: "from-emerald-900/70 via-teal-950/80 to-zinc-950",
    pillars: [
      {
        icon: "mic",
        title: "Conversational UI flows.",
        body: "Replaced complex POS terminals with tap-friendly interactive reply buttons and clear step prompts.",
      },
      {
        icon: "shapes",
        title: "Adaptive catalog engine.",
        body: "Automatically switches between physical product baskets and time-slot service bookings.",
      },
      {
        icon: "activity",
        title: "Live stock & alerts.",
        body: "Deducts stock per order and pushes instant low-stock and kitchen notifications to staff.",
      },
      {
        icon: "combine",
        title: "Dual-channel cash-up.",
        body: "Tracks online links alongside walk-in cash and speedpoint sales in one instant daily report.",
      },
    ],
  },
  {
    id: "opsflow",
    titleLines: ["OpsFlow. Redesigning how enterprise", "teams route tasks and track SLAs."],
    tags: ["#SaaS", "#DesignSystem"],
    category: "saas",
    product: "OpsFlow Operations SaaS",
    market: "B2B SaaS",
    year: "2026",
    prompt: "Route overdue Tier-1 tasks and update 4-stage Kanban SLA status...",
    summary:
      "I architected a multi-portal operations and SLA task-routing web application featuring role-tailored views for Admins, Managers, and Specialists, a 4-stage Kanban board, and real-time overdue SLA detection.",
    role: "Full-Stack Software Developer",
    outcome: "1-click interactive sandbox mode and immutable PostgreSQL activity logs.",
    stack: ["TypeScript", "React", "Tailwind CSS", "Node.js", "Express 5", "Prisma", "PostgreSQL"],
    accentBg: "from-indigo-900/70 via-slate-900/85 to-zinc-950",
    pillars: [
      {
        icon: "layers",
        title: "Role-tailored portals.",
        body: "Designed focused workspaces per role so teams see priority actions without screen clutter.",
      },
      {
        icon: "calendar",
        title: "4-stage Kanban & SLAs.",
        body: "Built responsive status boards with real-time overdue badges and priority filtering.",
      },
      {
        icon: "brain",
        title: "1-click sandbox mode.",
        body: "Created instant demo state seeding so reviewers can test workflows safely in seconds.",
      },
      {
        icon: "combine",
        title: "Relational data ledger.",
        body: "Engineered clean Prisma schemas and traceable PostgreSQL action histories.",
      },
    ],
  },
  {
    id: "eisa-prep",
    titleLines: ["EISA Prep. Spatial 3D study cards", "and timed exam simulation."],
    tags: ["#Website", "#DesignSystem"],
    category: "website",
    product: "EISA Prep EdTech Platform",
    market: "Web App ? EdTech",
    year: "2026",
    prompt: "Launch interactive 3D module cards & timed Paper 1 mock simulation...",
    summary:
      "I designed and developed an interactive 3D spatial exam preparation platform for NQF Level 5 Project Manager certification, combining a Three.js WebGL telemetry core with tactile CSS3 3D perspective cards.",
    role: "Frontend & Full-Stack Developer",
    outcome: "20 interactive modules, spaced-repetition drills, and timed Paper 1 & 2 mock exams.",
    stack: ["TypeScript", "HTML5", "CSS3 (preserve-3d)", "Three.js (WebGL)", "Glassmorphic UI"],
    accentBg: "from-amber-900/60 via-stone-900/85 to-zinc-950",
    pillars: [
      {
        icon: "shapes",
        title: "Spatial 3D interaction.",
        body: "Crafted smooth CSS3 preserve-3d card physics paired with a real-time Three.js WebGL core.",
      },
      {
        icon: "search",
        title: "Glanceable study flow.",
        body: "Structured 20 dense curriculum chapters into clean, progressive visual learning cards.",
      },
      {
        icon: "brain",
        title: "Spaced-repetition engine.",
        body: "Built adaptive recall loops that resurface weak concepts prior to exam day.",
      },
      {
        icon: "activity",
        title: "Timed exam workspace.",
        body: "Designed realistic Paper 1 & 2 mock assessments with immediate score diagnostics.",
      },
    ],
  },
];

export const JOURNEY = [
  { role: "Full-Stack Software Developer", org: "Independent & Product Builder", place: "Pretoria, South Africa", period: "2025?Now" },
  { role: "Frontend & UI Systems Developer", org: "Zula SA, OpsFlow & EISA Prep", place: "Gauteng / Remote", period: "2024?26" },
  { role: "Web Application & Database Builder", org: "Full-Stack TypeScript & SQL", place: "South Africa", period: "2023?24" },
];

export const SKILL_HUBS = [
  {
    name: "Frontend & UI Craft",
    skills: ["React 19", "TypeScript", "Next.js", "Tailwind CSS", "Three.js (WebGL)", "CSS3 3D Motion", "WCAG Accessibility"],
  },
  {
    name: "Backend & APIs",
    skills: ["Node.js", "Express 5", "NestJS", "RESTful APIs", "Webhooks", "State Machines", "Zod Validation"],
  },
  {
    name: "Databases & Cloud",
    skills: ["PostgreSQL", "MySQL", "Prisma ORM", "Supabase", "Vercel", "Render", "Git & GitHub"],
  },
  {
    name: "Design Systems & UX",
    skills: ["Design Tokens", "Micro-Interactions", "Data-Dense Dashboards", "Wireframing", "POPIA Transparency"],
  },
];
