import { glance, profile } from "@/data/site";
import PaintedWord from "@/components/ui/PaintedWord";
import SectionHeading from "@/components/ui/SectionHeading";
import CertShelf from "@/components/about/CertShelf";
import SkillTags from "@/components/about/SkillTags";

const term = "font-mono text-xs tracking-wider text-muted uppercase";

// The first paragraph is the intro, shown larger
const [intro, ...story] = profile.about;

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-6xl -scroll-mt-10 px-4 py-20 sm:px-8 md:-scroll-mt-20 md:py-28"
    >
      <SectionHeading number="02" label="About" id="about-title">
        I like knowing why things <PaintedWord>break</PaintedWord>.
      </SectionHeading>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] lg:gap-16">
        <div
          className="space-y-5 text-[1.1875rem] leading-relaxed"
          data-reveal=""
        >
          <p className="text-[1.3125rem] leading-normal">{intro}</p>
          {story.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <aside
          aria-labelledby="glance-title"
          className="spec-sheet self-start"
          data-reveal="2"
        >
          <span aria-hidden="true" className="pinned-tape" />
          <p id="glance-title" className={term}>
            At a glance
          </p>
          <dl className="mt-3.5 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4.5 gap-y-3 text-[1.0625rem]">
            {glance.map((fact) => (
              <div key={fact.label} className="contents">
                <dt className={term}>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <div className="cert-band mt-24" data-reveal="">
        <h3 className={term}>Certifications</h3>
        <div className="mx-auto mt-12 max-w-2xl">
          <CertShelf />
        </div>
      </div>

      <h3 className={`mt-24 ${term}`} data-reveal="">
        Skills
      </h3>
      <div className="mt-6" data-reveal="1">
        <SkillTags />
      </div>
    </section>
  );
}
