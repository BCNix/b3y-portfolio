import { profile, projects, skills } from "@/data/site";
import ProjectCard from "@/components/ProjectCard";

export default function HomePage() {
  return (
    <main>
      <section aria-labelledby="intro-title">
        <h1 id="intro-title">{profile.name}</h1>
        <p>{profile.role}</p>
        <p>{profile.tagline}</p>
        <p>{profile.location}</p>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        <ul>
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">About</h2>
        {profile.about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        <h3>Skills</h3>
        {skills.map((group) => (
          <div key={group.name}>
            <h4>{group.name}</h4>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Contact</h2>
        <p>
          The contact form is coming soon. Until then, reach me on{" "}
          <a
            href="https://www.linkedin.com/in/bielynavarette"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          .
        </p>
      </section>
    </main>
  );
}
