import { profile } from "@/data/site";
import PaintedWord from "@/components/ui/PaintedWord";
import SectionHeading from "@/components/ui/SectionHeading";
import ContactForm from "@/components/contact/ContactForm";
import CopyEmail from "@/components/contact/CopyEmail";

const term = "font-mono text-xs tracking-wider text-muted uppercase";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl -scroll-mt-10 px-4 py-20 sm:px-8 md:-scroll-mt-20 md:py-28"
    >
      <SectionHeading number="03" label="Contact" id="contact-title">
        Have a role to fill or a project to <PaintedWord>build</PaintedWord>?
      </SectionHeading>

      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:grid-rows-[auto_1fr]">
        <div
          className="space-y-2 text-[1.1875rem] leading-relaxed"
          data-reveal=""
        >
          <p>
            I&apos;m open to full-stack roles, remote or hybrid, and to small
            freelance builds.
          </p>
          <p>Tell me about it. We&apos;re one message away.</p>
        </div>

        {/* Phones: after the ticket. Wide screens: under the intro */}
        <div
          className="order-last lg:order-0 lg:col-start-1 lg:row-start-2"
          data-reveal="2"
        >
          <p className={term}>Or email me directly</p>
          <CopyEmail address={profile.email} />

          <p className={`${term} mt-10`}>Or find me on</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            {profile.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="tap-target border-b border-line pb-0.5 font-mono text-xs tracking-wider text-muted uppercase hover:text-ink"
              >
                {link.label} <span aria-hidden="true">↗</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        <div
          className="self-start lg:col-start-2 lg:row-span-2 lg:row-start-1"
          data-reveal="1"
        >
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
