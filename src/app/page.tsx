import { profile, projects } from "@/data/site";
import ProjectCard from "@/components/ProjectCard";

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
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </main>
  );
}
