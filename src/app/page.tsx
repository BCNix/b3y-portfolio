import Link from "next/link";
import { profile, projects } from "@/data/site";

export default function HomePage() {
  return (
    <main>
      <h1>{profile.name}</h1>
      <p>{profile.role}</p>
      <p>{profile.tagline}</p>
      <h2>Projects</h2>
      <ul>
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}/`}>{project.title}</Link>
            <p>{project.summary}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
