import type { BuiltProject } from "@/data/site";
import { formatMonth } from "@/lib/format";

const term = "font-mono text-xs tracking-wider text-muted uppercase";

// Strip the scheme for display: https://github.com/x → github.com/x
const shortUrl = (url: string) => url.replace(/^https?:\/\//, "");

export default function SpecSheet({ project }: { project: BuiltProject }) {
  return (
    <aside aria-labelledby="spec-title" className="spec-sheet">
      <span aria-hidden="true" className="pinned-tape" />
      <p id="spec-title" className={term}>
        Spec sheet
      </p>

      <dl className="mt-3.5 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4.5 gap-y-3 text-[1.0625rem]">
        <dt className={term}>Role</dt>
        <dd>{project.role}</dd>

        <dt className={term}>Started</dt>
        <dd>{formatMonth(project.started)}</dd>

        {project.cost && (
          <>
            <dt className={term}>Running cost</dt>
            <dd>
              {project.cost}
              {project.status === "in-progress" && (
                <small className="text-sm text-muted"> (target)</small>
              )}
            </dd>
          </>
        )}

        {project.liveUrl && (
          <>
            <dt className={term}>Live</dt>
            <dd>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wrap-break-word text-accent underline underline-offset-3"
              >
                {shortUrl(project.liveUrl)} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </>
        )}

        {project.repoUrl && (
          <>
            <dt className={term}>Code</dt>
            <dd>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="wrap-break-word text-accent underline underline-offset-3"
              >
                {shortUrl(project.repoUrl)} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </dd>
          </>
        )}
      </dl>
    </aside>
  );
}
