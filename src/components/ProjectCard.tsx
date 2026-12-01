import Link from "next/link";
import type { Project } from "@/data/site";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article>
      <h3>
        <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>
      {project.status === "in-progress" && <p>In progress</p>}
    </article>
  );
}
