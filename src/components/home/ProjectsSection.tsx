import Link from "next/link";
import { builtProjects, projects } from "@/data/site";
import PaintedWord from "@/components/ui/PaintedWord";
import ProjectCard from "@/components/projects/ProjectCard";
import UpNextCard from "@/components/projects/UpNextCard";
import SectionHeading from "@/components/ui/SectionHeading";

// The first two built projects get the large cards
const largeProjects = builtProjects.slice(0, 2);

// The first planned project in the array is shown as "Up next"
const upNext = projects.find((project) => project.status === "planned");

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="mx-auto max-w-6xl -scroll-mt-10 px-4 py-20 sm:px-8 md:-scroll-mt-20 md:py-28"
    >
      <SectionHeading number="01" label="Projects" id="projects-title">
        Things I&apos;ve <PaintedWord>built</PaintedWord>, end to end.
      </SectionHeading>

      <ul className="mt-14 flex flex-col gap-18 md:gap-24">
        {largeProjects.map((project, index) => (
          <li key={project.slug} data-reveal="">
            <ProjectCard
              project={project}
              figureNumber={index + 1}
              flip={index % 2 === 1}
            />
          </li>
        ))}
        {upNext && (
          <li data-reveal="">
            <UpNextCard
              project={upNext}
              figureNumber={largeProjects.length + 1}
              flip={largeProjects.length % 2 === 1}
            />
          </li>
        )}
      </ul>
      <Link
        href="/projects/"
        data-reveal=""
        className="mt-16 inline-flex items-baseline gap-2 border-t border-line pt-6 font-medium hover:text-accent md:mt-20"
      >
        See all projects
        <span aria-hidden="true" className="text-accent">
          →
        </span>
      </Link>
    </section>
  );
}
