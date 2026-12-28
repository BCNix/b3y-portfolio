// --- Types: the "shape" of my content ---

export type Link = {
  label: string;
  href: string;
};

type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  links: Link[];
  about: string[]; // one string per paragraph
};

type Fact = {
  label: string;
  value: string;
};

export type SkillGroup = {
  name: string;
  pigment: Pigment;
  items: string[];
};

type Pigment =
  | "lamp-black" // eg: Next.js
  | "prussian" // eg: TypeScript
  | "cerulean"
  | "cadmium"
  | "dioxazine"
  | "paynes-grey"
  | "sap"
  | "yellow-ochre"
  | "burnt-sienna";

export type StackItem = {
  name: string;
  pigment: Pigment;
};

export type ProjectFigure =
  | { kind: "diagram"; caption: string }
  | { kind: "screenshot"; src: string; alt: string; caption: string };

export type Result = {
  value?: string; // "100", "$0", "38s"
  label: string; // "Lighthouse performance"
};

export type ProjectBase = {
  slug: string;
  title: string;
  summary: string;
  stack: StackItem[];
  repoUrl?: string;
};

export type BuiltProject = ProjectBase & {
  status: "in-progress" | "shipped" | "archived";
  role: string; // "Solo"
  started: string; // "2026-11"
  cost?: string; // "$0/month"
  figure: ProjectFigure;
  problem: string;
  solution: string;
  outcome: string;
  results?: Result[];
  liveUrl?: string;
  debugLog?: string; // path from the repo root, e.g. "src/content/debug-log/<slug>.md"
};

export type PlannedProject = ProjectBase & {
  status: "planned";
};

export type Project = BuiltProject | PlannedProject;

type CertificationBase = {
  name: string;
  issuer: string;
};

export type EarnedCertification = CertificationBase & {
  status: "earned";
  issued: string; // "2026-10"
  expires?: string; // "2029-10"
  badgeImage: string;
  verifyUrl: string;
};

export type PlannedCertification = CertificationBase & {
  status: "planned";
  target: string; // "2027"
};

export type Certification = EarnedCertification | PlannedCertification;

export type ContactTopic = {
  id: "job" | "freelance" | "other";
  label: string;
  pigment: Pigment;
};

export type Hero = {
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  lead: string;
};

// --- Data: my real content ---
export const profile: Profile = {
  name: "Biely Navarette",
  role: "Full-stack developer · AWS & Cloudflare",
  tagline:
    "I build full-stack web apps and automate their infrastructure on AWS and Cloudflare.",
  location:
    "Victoria, BC, Canada. Open to remote, or hybrid in Vancouver/Richmond.",
  email: "biely.cdn@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/BCNix" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bielynavarette" },
  ],
  about: [
    "I've worked in tech support for over eight years. I started out repairing hardware, moved into network engineering, and now support a cloud platform used by enterprise customers.",
    "The part I enjoy most is finding out why something broke. A quick fix gets a customer working again, but the real fix stops it from happening next time. So I dig for the root cause, work with our developers to fix it, and write it up so the next person doesn't start from zero.",
    "Wanting to understand the code behind those problems is what got me into development. I build with React and TypeScript, and I'm learning backend, SQL, and cloud, mostly on AWS and Cloudflare. This site is one of those projects.",
    "I studied Electronics Engineering, and I'm now working toward the AWS Solutions Architect – Associate certification.",
  ],
};

export const glance: Fact[] = [
  { label: "Based in", value: "Victoria, BC" },
  { label: "Open to", value: "Remote, or hybrid" },
  { label: "Studied", value: "BSc Electronics Engineering" },
  { label: "Experience", value: "8+ years" },
];

export const skills: SkillGroup[] = [
  {
    name: "Frontend",
    pigment: "prussian",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Vite",
    ],
  },
  {
    name: "Backend",
    pigment: "cadmium",
    items: ["Cloudflare Workers", "REST APIs", "Zod"],
  },
  {
    name: "Cloud",
    pigment: "cerulean",
    items: [
      "AWS fundamentals (Cloud Practitioner certified)",
      "Cloudflare (DNS, Workers, Turnstile)",
    ],
  },
  {
    name: "DevOps",
    pigment: "dioxazine",
    items: [
      "Git/GitHub",
      "GitHub Actions",
      "Terraform",
      "Wrangler",
      "Playwright",
    ],
  },
  {
    name: "Troubleshooting",
    pigment: "sap",
    items: [
      "Debugging",
      "Root-cause analysis",
      "8+ years of technical support",
      "Documentation",
    ],
  },
  {
    name: "Tools",
    pigment: "paynes-grey",
    items: [
      "VS Code",
      "Command line",
      "Figma",
      "Claude (AI-assisted development)",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "portfolio-on-cloudflare",
    title: "Portfolio on Cloudflare",
    summary: "A $0/month static site with CI/CD and infrastructure as code.",
    stack: [
      { name: "Next.js", pigment: "lamp-black" },
      { name: "TypeScript", pigment: "prussian" },
      { name: "Tailwind CSS", pigment: "cerulean" },
      { name: "Cloudflare Workers", pigment: "cadmium" },
      { name: "Terraform", pigment: "dioxazine" },
      { name: "GitHub Actions", pigment: "paynes-grey" },
    ],
    repoUrl: "https://github.com/BCNix/b3y-portfolio",
    status: "in-progress",
    role: "Solo",
    started: "2026-11",
    cost: "$0/month",
    figure: { kind: "diagram", caption: "How biely.dev is built and served" },
    problem:
      "I wanted an always-on portfolio that costs $0 to run, and a real project to learn production practices: hosting, CI/CD, infrastructure as code, and security.",
    solution:
      "A Next.js site exported as static files and served from Cloudflare's edge with Workers static assets. Content lives in one typed TypeScript file, so adding a project is one small change.",
    outcome:
      "In progress. Results (Lighthouse scores, deploy time, monthly cost) will be added when it's finished.",
    results: [
      { label: "Lighthouse" },
      { label: "Deploy time" },
      { label: "Monthly cost" },
    ],
    debugLog: "src/content/debug-log/portfolio-on-cloudflare.md",
  },
  {
    slug: "expense-tracker",
    title: "Expense & Subscription Tracker",
    summary:
      "A full-stack expense tracker: typed Node.js API, PostgreSQL and a React dashboard, deployed to AWS. Sketching the architecture now.",
    stack: [],
    status: "planned",
    repoUrl: "https://github.com/BCNix",
  },
];

export const certifications: Certification[] = [
  {
    status: "earned",
    name: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    issued: "2026-10",
    expires: "2029-10",
    badgeImage: "/badges/aws-certified-cloud-practitioner.webp",
    verifyUrl:
      "https://www.credly.com/badges/32ae9f5f-4e85-4819-931a-1b442aef90e7/public_url",
  },
  {
    status: "planned",
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    target: "2027",
  },
];

// Public by design: the matching secret key lives only in Cloudflare
export const turnstileSiteKey = "0x4AAAAAAG-0EijNq_A4V5TP";

export const turnstilePublicTestKey = "1x00000000000000000000AA";

export const contactTopics: ContactTopic[] = [
  { id: "job", label: "Full-time role", pigment: "prussian" },
  { id: "freelance", label: "Freelance project", pigment: "cadmium" },
  { id: "other", label: "Just saying hi", pigment: "sap" },
];

export const hero: Hero = {
  eyebrow: "Open to full-stack roles · Remote or hybrid",
  headline: "I spent eight years fixing things.",
  headlineAccent: "Now I build them.",
  lead: "Full-stack developer working on AWS and Cloudflare.",
};

// Sample of type predicate written as a reusable named function
// When `isBuilt()` returns true, TypeScript treats `project` as a `BuiltProject`
function isBuilt(project: Project): project is BuiltProject {
  return project.status !== "planned";
}

export const builtProjects = projects.filter(isBuilt);

export function getProject(slug: string): BuiltProject | undefined {
  return builtProjects.find((project) => project.slug === slug);
}
