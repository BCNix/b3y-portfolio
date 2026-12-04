import Image from "next/image";
import { certifications, profile, projects, skills } from "@/data/site";
import { formatMonth } from "@/lib/format";
import ProjectCard from "@/components/ProjectCard";

const earned = certifications.filter((cert) => cert.status === "earned");
const planned = certifications.filter((cert) => cert.status === "planned");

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

        <h3>Certifications</h3>
        <ul>
          {earned.map((cert) => (
            <li key={cert.name}>
              <Image
                src={cert.badgeImage}
                alt={`${cert.name} badge`}
                width={96}
                height={96}
              />
              <p>{cert.name}</p>
              <p>
                Issued {formatMonth(cert.issued)}
                {cert.expires && <> · Expires {formatMonth(cert.expires)}</>}
              </p>
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify on Credly
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        {planned.map((cert) => (
          <p key={cert.name}>
            Next: {cert.name}, {cert.target}
          </p>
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
