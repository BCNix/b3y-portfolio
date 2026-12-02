import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

//Build-time: list every slug, so Next.js writes one HTML file per project
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

// Only the slugs above exist. Anything else is a 404.
export const dynamicParams = false;

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <main>
      <p>
        <Link href="/">← Back to home</Link>
      </p>

      <h1>{project.title}</h1>
      <p>{project.summary}</p>
      {project.status === "in-progress" && <p>In progress</p>}

      <h2>Stack</h2>
      <ul>
        {project.stack.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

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
