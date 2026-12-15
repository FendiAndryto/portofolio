export interface NavLink {
  readonly name: string;
  readonly href: string;
}

export interface ProfilePrinciple {
  readonly number: string;
  readonly tag: string;
  readonly title: string;
  readonly body: string;
}

export interface TimelineEntry {
  readonly period: string;
  readonly type: "Work Experience" | "Education";
  readonly title: string;
  readonly organization: string;
  readonly meta?: string;
  readonly summary: string;
  readonly points: readonly string[];
  readonly tech: readonly string[];
}

export interface ProjectImage {
  readonly src: string;
  readonly label: string;
  readonly width: number;
  readonly height: number;
}

export interface FeaturedProject {
  readonly id: string;
  readonly title: string;
  readonly role: string;
  readonly statusLabel: string;
  readonly windowTitle: string;
  readonly mockupKind: "browser" | "desktop";
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly tech: readonly string[];
  readonly images: readonly ProjectImage[];
  readonly liveUrl?: string;
  readonly repoUrl?: string;
}

export interface LiveDeployment {
  readonly name: string;
  readonly category: string;
  readonly domain: string;
  readonly blurb: string;
  readonly repoUrl?: string;
}

export interface SkillGroup {
  readonly group: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface SocialLink {
  readonly name: string;
  readonly handle: string;
  readonly href: string;
  readonly icon: string;
}

export const RESUME_PATH = "/CV_Fendi_Andriyanto_2026.pdf";

export const PROFILE = {
  firstName: "Fendi",
  lastName: "Andriyanto",
  fullName: "Fendi Andriyanto",
  role: "Full-Stack & Mobile Software Developer",
  status: "Full-Stack & Mobile Developer",
  location: "Tangerang, Indonesia · GMT+7",
  email: "fendiandryto@gmail.com",
  heroSummary:
    "Full-stack and mobile developer building web platforms, React Native & Flutter apps, and backend services—from clean UI to self-hosted Linux deployments.",
  aboutIntro:
    "I'm an Informatics Engineering graduate from ITB Bina Sarana Global (GPA 3.85/4.00) based in Tangerang. I enjoy owning products end-to-end—shipping React Native, Next.js, FastAPI, and Laravel apps, and running my own containerized deployments on Ubuntu Linux.",
  codePreview: [
    { n: "01", text: "const fendi = {" },
    { n: "02", text: '  role: "Full-Stack & Mobile Developer",' },
    { n: "03", text: '  focus: "Web, Mobile & Backend Systems",' },
    { n: "04", text: '  stack: ["React Native", "Next.js", "FastAPI", "Laravel"],' },
    { n: "05", text: '  infra: ["Docker", "Ubuntu Linux", "Cloudflare Tunnels"],' },
    { n: "06", text: '  location: "Tangerang, ID (GMT+7)",' },
    { n: "07", text: "};" },
    { n: "08", text: "" },
    { n: "09", text: "export default fendi;" },
  ],
  quickFacts: [
    { value: "4", label: "Live Services" },
    { value: "3.85", label: "Informatics GPA" },
    { value: "UI → Ops", label: "Full-Stack Delivery" },
  ],
} as const;

export const NAV_LINKS: readonly NavLink[] = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Deployments", href: "#deployments" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export const PRINCIPLES: readonly ProfilePrinciple[] = [
  {
    number: "01",
    tag: "Product First",
    title: "Understand the Problem First",
    body: "Before writing code, I map out user flows, edge cases, and data boundaries so features stay simple to maintain as requirements grow.",
  },
  {
    number: "02",
    tag: "Engineering",
    title: "Clean & Type-Safe Code",
    body: "Clear module boundaries, strict TypeScript or Pydantic schemas, and automated tests so changes stay predictable and easy to review.",
  },
  {
    number: "03",
    tag: "Delivery",
    title: "Built to Run in Production",
    body: "From Docker Compose and database migrations to reverse proxies, backups, and monitoring—I care about how software behaves after deployment.",
  },
];

export const TIMELINE: readonly TimelineEntry[] = [
  {
    period: "Sep 2026 – Present",
    type: "Work Experience",
    title: "Software Developer",
    organization: "PT Aube Tera Indonesia",
    summary:
      "Building cross-platform mobile apps, backend APIs, and internal tooling across the full product delivery cycle.",
    points: [
      "Developed cross-platform mobile applications using React Native (Expo) integrated with Laravel REST API services.",
      "Designed application UI/UX flows, translating business requirements into functional screens and component patterns.",
      "Managed production readiness end-to-end, including server configuration, deployment pipelines, and mobile app builds.",
      "Provisioned and configured local AI infrastructure on Mac Mini to support internal software development workflows.",
    ],
    tech: ["React Native (Expo)", "Laravel", "REST API", "UI/UX Design", "Local AI", "Deployment"],
  },
  {
    period: "2022 – 2026",
    type: "Education",
    title: "Bachelor of Informatics Engineering",
    organization: "Institute Technology and Business Bina Sarana Global",
    meta: "GPA 3.85 / 4.00",
    summary:
      "Focused on software engineering, web & mobile application development, computer vision, and Linux server administration.",
    points: [
      "Built a real-time face recognition attendance platform using Python, OpenCV (Haar Cascade & LBPH), Flask, and PostgreSQL.",
      "Built and deployed the official campus student council web portal (BEM Global Institut) serving live institutional content.",
      "Self-hosted personal and campus applications on an Ubuntu Linux server with Docker, Cloudflare Tunnels, and Grafana monitoring.",
    ],
    tech: ["Software Engineering", "Python & OpenCV", "Full-Stack Web", "Linux Server"],
  },
];

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    id: "pipstride",
    title: "Pipstride",
    role: "Creator & Full-Stack Developer",
    statusLabel: "Live · Private Repo",
    windowTitle: "pipstridelab.com",
    mockupKind: "browser",
    summary:
      "Read-only MetaTrader 5 telemetry and trading journal platform. A passive MQL5 background sensor streams account state over HTTPS to a FastAPI, PostgreSQL, and Redis backend—with order execution disabled by design.",
    highlights: [
      "Per-connection bridge tokens stored as SHA-256 hashes only, auto-bound to a single MT5 account number.",
      "Revocable JWT sessions, Redis-backed rate limiting, Alembic migration drift checks, and GitHub Actions CI with Pytest.",
      "Multi-origin Docker Compose + Caddy setup (marketing, console, IP-allowlisted admin) with automated PostgreSQL backups.",
    ],
    tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "MQL5", "Docker", "Caddy"],
    images: [
      { src: "/projects/pipstride-1.png", label: "Overview", width: 2160, height: 1350 },
      { src: "/projects/pipstride-2.png", label: "Telemetry UI", width: 2160, height: 1350 },
      { src: "/projects/pipstride-3.png", label: "Architecture", width: 2160, height: 1350 },
    ],
    liveUrl: "https://pipstridelab.com",
  },
  {
    id: "cliper",
    title: "Cliper Studio",
    role: "Creator & Full-Stack Developer",
    statusLabel: "Open Source · Desktop App",
    windowTitle: "Cliper Studio — Desktop App",
    mockupKind: "desktop",
    summary:
      "Automated AI video clipping pipeline that scans YouTube, Twitch, or local videos for highlight moments, downloads only the selected time ranges, generates subtitles, and renders 9:16 vertical MP4 clips with face tracking.",
    highlights: [
      "BYOK multi-provider AI setup supporting Gemini and OpenAI-compatible models, plus Groq Whisper and local Faster-Whisper STT.",
      "Range-only media fetching with yt-dlp and hardware-accelerated vertical rendering via FFmpeg and Remotion.",
      "React 19 + TypeScript studio UI packaged as a standalone Windows desktop app via PyInstaller, PyWebView, and Inno Setup.",
    ],
    tech: [
      "FastAPI",
      "Python",
      "React 19",
      "TypeScript",
      "Remotion",
      "Gemini API",
      "Faster-Whisper",
      "FFmpeg",
    ],
    images: [
      { src: "/projects/cliper-2.png", label: "Rendered Clips", width: 2160, height: 1350 },
      { src: "/projects/cliper-1.png", label: "Studio Input", width: 2160, height: 1350 },
      { src: "/projects/cliper-3.png", label: "AI Providers", width: 2160, height: 1350 },
    ],
    repoUrl: "https://github.com/FendiAndryto/cliper",
  },
  {
    id: "nikahin",
    title: "Nikahin",
    role: "Full-Stack Developer",
    statusLabel: "Live SaaS",
    windowTitle: "nikahin.web.id",
    mockupKind: "browser",
    summary:
      "Multi-tenant SaaS platform for creating and managing digital wedding and event invitations with custom domain routing, personalized guest URLs, and real-time RSVP tracking.",
    highlights: [
      "Dynamic tenant resolution supporting vanity links and custom domain routing per event.",
      "Server-rendered Next.js pages backed by PostgreSQL and Prisma for fast mobile loading.",
      "Containerized with Docker and served through Cloudflare Tunnels on self-hosted Linux infrastructure.",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Tailwind CSS", "Docker"],
    images: [
      { src: "/projects/nikahin-3.png", label: "Landing Page", width: 1920, height: 833 },
      { src: "/projects/nikahin-1.png", label: "Dashboard", width: 1920, height: 833 },
      { src: "/projects/nikahin-2.png", label: "Invitation View", width: 1920, height: 833 },
    ],
    liveUrl: "https://nikahin.web.id",
  },
  {
    id: "face-recognition-attendance",
    title: "E-Presensi Global",
    role: "Full-Stack & Computer Vision Developer",
    statusLabel: "Live · Open Source",
    windowTitle: "presensi-global-institut.homever.my.id",
    mockupKind: "browser",
    summary:
      "Biometric attendance web system built with Python, OpenCV, and Flask REST APIs to replace manual check-ins with real-time facial recognition, dataset enrollment, and admin reporting.",
    highlights: [
      "Uses Haar Cascade detection and LBPH face recognition with an in-app model retraining trigger after dataset updates.",
      "Admin dashboard for tracking daily check-in/check-out timestamps, work duration, and employee dataset status.",
      "Deployed live with PostgreSQL persistence behind a reverse proxy on Ubuntu Server.",
    ],
    tech: ["Python", "OpenCV", "LBPH", "Flask", "PostgreSQL", "Docker"],
    images: [
      { src: "/projects/presensi-2.png", label: "Admin Dashboard", width: 1920, height: 833 },
      { src: "/projects/presensi-3.png", label: "Dataset & Training", width: 1920, height: 833 },
      { src: "/projects/presensi-1.png", label: "Login Portal", width: 1920, height: 833 },
    ],
    liveUrl: "https://presensi-global-institut.homever.my.id",
    repoUrl: "https://github.com/FendiAndryto/Presensi-Machine-Learning",
  },
];

export const LIVE_DEPLOYMENTS: readonly LiveDeployment[] = [
  {
    name: "Pipstride",
    category: "Trading Telemetry SaaS",
    domain: "pipstridelab.com",
    blurb:
      "Public landing site and read-only MetaTrader 5 telemetry & journal console running on Docker and Caddy.",
  },
  {
    name: "Nikahin",
    category: "Multi-Tenant SaaS",
    domain: "nikahin.web.id",
    blurb:
      "Digital wedding & event invitation platform with custom domain routing and real-time RSVP management.",
  },
  {
    name: "BEM Global Institut",
    category: "Campus Organization Portal",
    domain: "bem-global-institut.homever.my.id",
    blurb:
      "Official web portal for the campus student council featuring organizational structure, news, and event updates.",
    repoUrl: "https://github.com/FendiAndryto/landing_page_bem",
  },
  {
    name: "E-Presensi Global",
    category: "Face Recognition Attendance",
    domain: "presensi-global-institut.homever.my.id",
    blurb:
      "Biometric attendance platform combining OpenCV LBPH recognition with Flask APIs and an admin reporting dashboard.",
    repoUrl: "https://github.com/FendiAndryto/Presensi-Machine-Learning",
  },
];

export const SELF_HOSTED_INFRA = {
  title: "Self-Hosted Linux Infrastructure",
  description:
    "Most of these services run on my own Ubuntu Linux server—containerized with Docker Compose, exposed securely without open router ports via Cloudflare Tunnels, automated with Ansible, and monitored with Prometheus & Grafana.",
  stack: [
    "Ubuntu Server",
    "Docker Compose",
    "Cloudflare Tunnels",
    "Caddy & Nginx",
    "Ansible",
    "Tailscale",
    "Prometheus & Grafana",
  ],
} as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    group: "Mobile & Frontend",
    description: "Cross-platform mobile apps and responsive web interfaces.",
    items: [
      "React Native (Expo)",
      "Next.js",
      "React",
      "Flutter & Dart",
      "TypeScript",
      "Tailwind CSS",
      "Remotion",
      "UI/UX Design",
    ],
  },
  {
    group: "Backend & Databases",
    description: "REST APIs, relational data modeling, and caching layers.",
    items: [
      "FastAPI",
      "Laravel",
      "Node.js",
      "Flask",
      "PostgreSQL",
      "Redis",
      "MySQL",
      "Supabase & Firebase",
    ],
  },
  {
    group: "DevOps & Self-Hosting",
    description: "Containerized deployments, reverse proxies, and observability.",
    items: [
      "Docker & Compose",
      "Ubuntu Linux",
      "Cloudflare Tunnels",
      "Caddy & Nginx",
      "Ansible",
      "Tailscale",
      "Prometheus & Grafana",
      "GitHub Actions CI",
    ],
  },
  {
    group: "AI, Media & Vision",
    description: "Practical AI integrations, video pipelines, and computer vision.",
    items: [
      "Local AI (Mac Mini)",
      "Gemini API",
      "Faster-Whisper",
      "FFmpeg",
      "Python",
      "OpenCV & LBPH",
      "SQLAlchemy & Alembic",
      "Pytest",
    ],
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    name: "GitHub",
    handle: "github.com/FendiAndryto",
    href: "https://github.com/FendiAndryto",
    icon: "↗",
  },
  {
    name: "LinkedIn",
    handle: "linkedin.com/in/fendi-andriyanto-942aba297",
    href: "https://id.linkedin.com/in/fendi-andriyanto-942aba297",
    icon: "↗",
  },
  {
    name: "Resume (PDF)",
    handle: "CV_Fendi_Andriyanto_2026.pdf",
    href: RESUME_PATH,
    icon: "↓",
  },
];
