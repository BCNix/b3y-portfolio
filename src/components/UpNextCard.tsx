import type { PlannedProject } from "@/data/site";
import PinnedSheet from "@/components/PinnedSheet";
import { zigzagGrid } from "@/lib/zigzag";

type UpNextCardProps = {
  project: PlannedProject;
  figureNumber: number;
  flip?: boolean;
};

export default function UpNextCard({
  project,
  figureNumber,
  flip = false,
}: UpNextCardProps) {
  return (
    <article className={zigzagGrid(flip)}>
      <PinnedSheet
        number={figureNumber}
        caption="Not drawn yet"
        flip={flip}
        blank
        className={flip ? "lg:order-2" : ""}
      >
        <span aria-hidden="true" className="blank-mark">
          ?
        </span>
      </PinnedSheet>

      <div>
        <p className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
          <span
            aria-hidden="true"
            className="size-1.75 rounded-full border-[1.5px] border-dashed border-muted"
          />
          Up next · Planning
        </p>

        <h3 className="mt-3.5 mb-2.5 text-3xl leading-[1.1] tracking-[-0.02em] md:text-[2.375rem]">
          {project.title}
        </h3>

        <p className="max-w-[38ch] text-lg leading-normal text-muted">
          {project.summary}
        </p>

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/gh mt-7 inline-flex items-baseline gap-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            Follow along on GitHub
            <span
              aria-hidden="true"
              className="inline-block text-accent transition-transform group-hover/gh:translate-x-0.75 group-hover/gh:-translate-y-0.75 motion-reduce:transition-none"
            >
              ↗
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
