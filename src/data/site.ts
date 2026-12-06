// --- Types: the "shape" of my content ---

export type Link = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  links: Link[];
  about: string[]; // one string per paragraph
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type Project = {
  slug: string; // used in the URL: /projects/<slug>/
  title: string;
  summary: string;
  stack: string[];
  problem: string;
  solution: string;
  outcome: string;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: "in-progress" | "done";
};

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
  links: [
    { label: "GitHub", href: "https://github.com/BCNix" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bielynavarette" },
  ],
  about: [
    "I started in technical support in 2014. Helping people solve real problems taught me to listen, troubleshoot, and explain things simply. I studied Electronics Engineering (BSc), which gave me a strong base in how electronic devices work. Over time, I moved from fixing problems to building software.",
    "Today I work full-time as a Technical Support Analyst. At the same company, I also work part-time as a Customer Success Manager and junior software developer. I build frontends with React, including this site. I passed the AWS Certified Cloud Practitioner exam in October 2026, and I'm now learning backend development and cloud architecture by building real projects.",
    "I want a full-stack developer role where I can analyze problems, write code, and debug across the whole stack. I'm working toward the AWS Solutions Architect – Associate certification (planned for 2027) so I can design and run reliable cloud systems. I'm looking for a team that values continuous learning and clear communication.",
  ],
};

export const skills: SkillGroup[] = [
  {
    name: "Frontend",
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
  { name: "Backend", items: ["Cloudflare Workers", "REST APIs", "Zod"] },
  {
    name: "Cloud",
    items: [
      "AWS fundamentals (Cloud Practitioner certified)",
      "Cloudflare (DNS, Workers, Turnstile)",
    ],
  },
  {
    name: "DevOps",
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
    items: [
      "Debugging",
      "Root-cause analysis",
      "10+ years of technical support",
      "Documentation",
    ],
  },
  {
    name: "Tools",
    items: [
      "VS Code",
      "Command line",
      "Figma",
      "Claude Code (AI-assisted development)",
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "portfolio-on-cloudflare",
    title: "Portfolio on Cloudflare",
    summary: "A $0/month static site with CI/CD and infrastructure as code.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare Workers",
      "Terraform",
      "GitHub Actions",
    ],
    problem:
      "I wanted an always-on portfolio that costs $0 to run, and a real project to learn production practices: hosting, CI/CD, infrastructure as code, and security.",
    solution:
      "A Next.js site exported as static files and served from Cloudflare's edge with Workers static assets. Content lives in one typed TypeScript file, so adding a project is one small change.",
    outcome:
      "In progress. Results (Lighthouse scores, deploy time, monthly cost) will be added when it's finished.",
    repoUrl: "https://github.com/BCNix/b3y-portfolio",
    featured: true,
    status: "in-progress",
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

export const hero: Hero = {
  eyebrow: "Open to full-stack roles · Remote or hybrid",
  headline: "I spent twelve years fixing things.",
  headlineAccent: "Now I build them.",
  lead: "Full-stack developer working on AWS and Cloudflare.",
};

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
