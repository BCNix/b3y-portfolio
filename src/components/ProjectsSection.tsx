import { builtProjects, projects } from "@/data/site";
import PaintedWord from "@/components/PaintedWord";
import ProjectCard from "@/components/ProjectCard";
import UpNextCard from "@/components/UpNextCard";

// The first two built projects get the large cards
const largeProjects = builtProjects.slice(0, 2);

// The first planned project in the array is shown as "Up next"
const upNext = projects.find((project) => project.status === "planned");

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-8 md:py-28"
    >
      <p className="font-mono text-xs tracking-wider text-muted uppercase">
        <span className="text-accent">01</span> · Projects
      </p>
      <h2
        id="projects-title"
        className="mt-4 max-w-190 text-4xl leading-[1.05] tracking-[-0.03em] md:text-5xl"
      >
        Things I&apos;ve <PaintedWord>built</PaintedWord>, end to end.
      </h2>

      <ul className="mt-14 flex flex-col gap-18 md:gap-24">
        {largeProjects.map((project, index) => (
          <li key={project.slug}>
            <ProjectCard
              project={project}
              figureNumber={index + 1}
              flip={index % 2 === 1}
            />
          </li>
        ))}
        {upNext && (
          <li>
            <UpNextCard
              project={upNext}
              figureNumber={largeProjects.length + 1}
              flip={largeProjects.length % 2 === 1}
            />
          </li>
        )}
      </ul>
    </section>
  );
}
