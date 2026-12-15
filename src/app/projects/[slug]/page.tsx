import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { builtProjects, getProject } from "@/data/site";
import PaintedTags from "@/components/PaintedTags";
import PaintedWord from "@/components/PaintedWord";
import PinnedSheet from "@/components/PinnedSheet";
import PortfolioArchitecture from "@/components/PortfolioArchitecture";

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

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const words = project.title.split(" ");
  const lastWord = words.pop();

  return (
    <main>
      <p>
        <Link href="/">← Back to home</Link>
      </p>

      <h1>
        {words.join(" ")} <PaintedWord>{lastWord}</PaintedWord>
      </h1>
      <p>{project.summary}</p>
      {project.status === "in-progress" && <p>In progress</p>}

      <PaintedTags stack={project.stack} className="mt-6" />
      <PinnedSheet
        number={1}
        caption={project.figure.caption}
        className="mt-10 max-w-5xl"
      >
        {project.figure.kind === "diagram" && <PortfolioArchitecture />}
      </PinnedSheet>

      <h2>Problem</h2>
      <p>{project.problem}</p>

      <h2>Solution</h2>
      <p>{project.solution}</p>

      <h2>Outcome</h2>
      <p>{project.outcome}</p>

      {project.repoUrl && (
        <p>
          <a href={project.repoUrl}>View the code on GitHub</a>
        </p>
      )}
    </main>
  );
}
