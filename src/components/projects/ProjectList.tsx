import Image from "next/image";
import Link from "next/link";
import type { BuiltProject, PlannedProject } from "@/data/site";
import PaintedTags from "@/components/ui/PaintedTags";
import PortfolioArchitectureSmall from "@/components/projects/architecture/PortfolioArchitectureSmall";
import ProjectStatus from "@/components/projects/ProjectStatus";

type ProjectListProps = {
  projects: BuiltProject[];
  upNext?: PlannedProject;
};

const rowGrid =
  "grid grid-cols-[5.5rem_minmax(0,1fr)] items-center gap-x-5 gap-y-3 px-1 py-5.5 sm:grid-cols-[8.25rem_minmax(0,1fr)_auto] sm:gap-x-7";

function MiniFigure({ project }: { project: BuiltProject }) {
  const { figure } = project;
  if (figure.kind === "diagram") return <PortfolioArchitectureSmall />;

  return (
    <Image
      src={figure.src}
      alt=""
      fill
      sizes="8.25rem"
      className="object-cover object-top"
    />
  );
}

export default function ProjectList({ projects, upNext }: ProjectListProps) {
  return (
    <ul className="border-t border-line">
      {projects.map((project) => (
        <li key={project.slug} className="project-row border-b border-line">
          <Link
            href={`/projects/${project.slug}/`}
            className={`group ${rowGrid} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
          >
            <span className="project-mini block">
              <span className="relative block aspect-16/10 overflow-hidden">
                <MiniFigure project={project} />
              </span>
            </span>

            <span className="block">
              <ProjectStatus status={project.status} />
              <span className="mt-1.5 mb-0.5 block text-2xl tracking-[-0.015em] group-hover:text-accent md:text-[1.625rem]">
                {project.title}
              </span>
              <span className="block text-[1.0625rem] text-muted">
                {project.summary}
              </span>
            </span>

            <span className="col-span-2 flex items-center justify-between gap-5 sm:col-span-1">
              <PaintedTags stack={project.stack.slice(0, 2)} />
              <span
                aria-hidden="true"
                className="text-[1.375rem] text-accent transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
              >
                →
              </span>
            </span>
          </Link>
        </li>
      ))}

      {upNext && (
        <li className="project-row border-b border-line">
          <div className={rowGrid}>
            <span className="project-mini project-mini-blank flex aspect-16/10 items-center justify-center font-mono text-2xl">
              ?
            </span>

            <span className="block">
              <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
                <span
                  aria-hidden="true"
                  className="size-1.75 rounded-full border-[1.5px] border-dashed border-muted"
                />
                Up next · Planning
              </span>
              <span className="mt-1.5 mb-0.5 block text-2xl tracking-[-0.015em] text-muted md:text-[1.625rem]">
                {upNext.title}
              </span>
              <span className="block text-[1.0625rem] text-muted">
                {upNext.summary}
              </span>
            </span>

            {upNext.repoUrl && (
              <a
                href={upNext.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-target col-span-2 justify-self-start font-mono text-xs tracking-wider text-muted uppercase hover:text-ink sm:col-span-1 sm:justify-self-end"
              >
                Follow on GitHub <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </li>
      )}
    </ul>
  );
}
