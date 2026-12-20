import type { Metadata } from "next";
import Link from "next/link";
import { builtProjects, projects } from "@/data/site";
import PaintedWord from "@/components/ui/PaintedWord";
import ProjectList from "@/components/projects/ProjectList";

export const metadata: Metadata = {
  title: "All projects",
  description: "Every project I've built, with a case study for each.",
};

const upNext = projects.find((project) => project.status === "planned");
const plannedCount = projects.length - builtProjects.length;

export default function ProjectsPage() {
  return (
    <main
      id="main"
      className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 sm:px-8 md:pb-32"
    >
      <p className="flex items-center justify-between pt-10" data-reveal="">
        <Link href="/" className="text-muted hover:text-ink">
          ← Home
        </Link>
        <span className="font-mono text-xs tracking-wider text-muted uppercase">
          {builtProjects.length} built · {plannedCount} planned
        </span>
      </p>

      <h1
        className="mt-10 max-w-200 text-[2.875rem] leading-[1.02] tracking-[-0.035em] md:text-[4.75rem]"
        data-reveal="1"
      >
        Everything I&apos;ve <PaintedWord>built</PaintedWord>.
      </h1>
      <p
        className="mt-4.5 max-w-140 text-[1.3125rem] leading-normal text-muted"
        data-reveal="2"
      >
        Each project opens a case study: the problem, how it&apos;s built, and
        what broke along the way.
      </p>

      <div className="mt-14" data-reveal="3">
        <ProjectList projects={builtProjects} upNext={upNext} />
      </div>
    </main>
  );
}
