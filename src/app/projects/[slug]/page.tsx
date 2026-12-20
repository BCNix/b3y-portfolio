import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { builtProjects, getProject } from "@/data/site";
import PaintedTags from "@/components/ui/PaintedTags";
import PaintedWord from "@/components/ui/PaintedWord";
import PortfolioArchitectureFigure from "@/components/projects/architecture/PortfolioArchitectureFigure";
import ProjectStatus from "@/components/projects/ProjectStatus";
import SpecSheet from "@/components/projects/SpecSheet";
import DebugLog from "@/components/projects/DebugLog";
import { readDebugLog } from "@/lib/debugLog";
import BackLink from "@/components/layout/BackLink";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// output: "export" (see next.config.ts) = no server at request time.
// So everything here runs at BUILD time:
//   generateStaticParams → once: lists which pages to create
//   generateMetadata     → once per slug: <title> and <meta>
//   ProjectPage          → once per slug: the HTML body
export function generateStaticParams() {
  return builtProjects.map((project) => ({ slug: project.slug }));
}

// Only the slugs above exist. Anything else is a 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return { title: project.title, description: project.summary };
}

const monoLabel = "font-mono text-xs tracking-wider text-muted uppercase";

function StoryRow({
  number,
  label,
  children,
}: {
  number: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-2.5 border-t border-line py-9 md:grid-cols-[13.75rem_minmax(0,1fr)] md:gap-6">
      <h2 className={monoLabel}>
        <span className="text-accent">{number}</span> · {label}
      </h2>
      <div className="text-lg leading-[1.55] md:text-[1.375rem]">
        {children}
      </div>
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const words = project.title.split(" ");
  const lastWord = words.pop();

  // Position in the array → "Project 01" and the next project's link
  const index = builtProjects.indexOf(project);
  const number = String(index + 1).padStart(2, "0");
  const next = builtProjects[index + 1];
  const debugEntries = project.debugLog ? readDebugLog(project.debugLog) : [];

  return (
    <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-8">
      <p className="flex items-center justify-between pt-10">
        <BackLink fallback="/projects/" className="text-muted hover:text-ink">
          ← Back
        </BackLink>
        <span className={monoLabel}>
          <Link
            href="/projects/"
            className="border-b border-line pb-0.5 hover:text-ink"
          >
            All projects
          </Link>{" "}
          · Project {number}
        </span>
      </p>

      <div className="grid items-end gap-10 pt-10 pb-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)] lg:gap-16 lg:pb-18">
        <div>
          <ProjectStatus status={project.status} />
          <h1 className="mt-4 mb-4.5 text-[2.875rem] leading-[1.02] tracking-[-0.035em] md:text-[4.75rem]">
            {words.join(" ")} <PaintedWord>{lastWord}</PaintedWord>
          </h1>
          <p className="max-w-140 text-[1.3125rem] leading-normal text-muted">
            {project.summary}
          </p>
          <PaintedTags stack={project.stack} className="mt-7" />
        </div>

        <SpecSheet project={project} />
      </div>

      {project.figure.kind === "diagram" && <PortfolioArchitectureFigure />}

      <section aria-label="Case study" className="mt-24">
        <StoryRow number="01" label="Problem">
          <p className="max-w-[62ch]">{project.problem}</p>
        </StoryRow>
        <StoryRow number="02" label="Solution">
          <p className="max-w-[62ch]">{project.solution}</p>
        </StoryRow>
        <StoryRow number="03" label="Outcome">
          <p
            className={`max-w-[62ch] ${project.status === "in-progress" ? "text-muted" : ""}`}
          >
            {project.outcome}
          </p>
          {project.results && (
            <ul aria-label="Results" className="mt-5 flex flex-wrap gap-3">
              {project.results.map((result) => (
                <li
                  key={result.label}
                  className="min-w-37.5 border border-dashed border-muted px-4.5 py-3"
                >
                  <span className={`block ${monoLabel}`}>{result.label}</span>
                  <span className="mt-1 block text-[1.75rem] text-muted">
                    {result.value ?? (
                      <>
                        <span aria-hidden="true">—</span>
                        <span className="sr-only">Not measured yet</span>
                      </>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </StoryRow>
      </section>

      {debugEntries.length > 0 && (
        <DebugLog
          entries={debugEntries}
          fullLogUrl={
            project.repoUrl &&
            `${project.repoUrl}/blob/main/${project.debugLog}`
          }
        />
      )}

      <nav
        aria-label="More projects"
        className="mt-28 mb-24 grid border-t border-line sm:grid-cols-2"
      >
        <Link
          href="/projects/"
          className="flex flex-col gap-1.5 py-7 text-2xl hover:text-accent"
        >
          <span className={monoLabel}>Every project</span>← All projects
        </Link>
        {next && (
          <Link
            href={`/projects/${next.slug}/`}
            className="flex flex-col gap-1.5 border-t border-line py-7 text-2xl hover:text-accent sm:items-end sm:border-t-0 sm:border-l sm:text-right"
          >
            <span className={monoLabel}>Next project</span>
            {next.title} →
          </Link>
        )}
      </nav>
    </main>
  );
}
