import Image from "next/image";
import Link from "next/link";
import type { BuiltProject, ProjectFigure } from "@/data/site";
import PinnedSheet from "@/components/PinnedSheet";
import PaintedTags from "@/components/PaintedTags";
import PortfolioArchitectureSmall from "@/components/PortfolioArchitectureSmall";

type ProjectCardProps = {
  project: BuiltProject;
  figureNumber: number;
  flip?: boolean;
};

const statusLabel: Record<BuiltProject["status"], string> = {
  "in-progress": "In progress",
  shipped: "Shipped",
  archived: "Archived",
};

const statusDot: Record<BuiltProject["status"], string> = {
  "in-progress": "bg-accent",
  shipped: "bg-muted",
  archived: "border border-muted",
};

const subLink =
  "relative z-10 border-b border-line pb-0.5 font-mono text-xs tracking-wider text-muted uppercase hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

function CardFigure({ figure }: { figure: ProjectFigure }) {
  if (figure.kind === "diagram") return <PortfolioArchitectureSmall />;

  return (
    <div className="relative aspect-16/10 border border-[#1d1b16]">
      <Image
        src={figure.src}
        alt={figure.alt}
        fill
        sizes="(min-width: 1024px) 34rem, 100vw"
        className="object-cover object-top"
      />
    </div>
  );
}

export default function ProjectCard({
  project,
  figureNumber,
  flip = false,
}: ProjectCardProps) {
  return (
    <article
      className={`project-card group relative grid items-center gap-8 lg:gap-16 ${flip ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]"}`}
    >
      <PinnedSheet
        number={figureNumber}
        caption={project.figure.caption}
        flip={flip}
        className={flip ? "lg:order-2" : ""}
      >
        <CardFigure figure={project.figure} />
      </PinnedSheet>

      <div>
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
          <span
            aria-hidden="true"
            className={`size-1.75 rounded-full ${statusDot[project.status]}`}
          />
          {statusLabel[project.status]}
        </p>

        <h3 className="mt-3.5 mb-2.5 text-3xl leading-[1.1] tracking-[-0.02em] md:text-[2.375rem]">
          <Link
            href={`/projects/${project.slug}/`}
            className="stretched-link focus-visible:outline-none"
          >
            {project.title}
          </Link>
        </h3>

        <p className="max-w-[38ch] text-lg leading-normal text-muted">
          {project.summary}
        </p>

        <PaintedTags stack={project.stack} className="mt-6" />

        <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <span aria-hidden="true" className="font-medium">
            Read the case study{" "}
            <span className="inline-block text-accent transition-transform group-hover:translate-x-1 motion-reduce:transition-none">
              →
            </span>
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={subLink}
            >
              Live <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={subLink}
            >
              Code <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
