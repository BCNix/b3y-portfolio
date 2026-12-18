import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <ProjectsSection />
      <AboutSection />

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
