import Image from "next/image";
import { certifications, hero } from "@/data/site";
import { formatMonth } from "@/lib/format";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

const latest = certifications.find((cert) => cert.status === "earned");
const next = certifications.find((cert) => cert.status === "planned");

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-8 lg:min-h-[min(calc(100svh-4.5rem),50rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]"
    >
      <div className="py-12 lg:py-0">
        <p className="font-mono text-xs tracking-wider text-muted uppercase motion-safe:animate-rise">
          <span aria-hidden="true" className="text-accent">
            ●
          </span>{" "}
          {hero.eyebrow}
        </p>
        <h1
          id="hero-title"
          className="my-5 text-[2.5rem] leading-[1.02] tracking-[-0.038em] md:text-[4.75rem] motion-safe:animate-rise motion-safe:[animation-delay:80ms]"
        >
          {hero.headline}{" "}
          <span className="text-muted">{hero.headlineAccent}</span>
        </h1>
        <p className="max-w-130 text-base leading-normal text-muted md:text-lg motion-safe:animate-rise motion-safe:[animation-delay:160ms]">
          {hero.lead}
        </p>
        <div className="mt-7 flex flex-wrap gap-2 motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link skips the scroll when the URL already ends in this #hash */}
          <a
            href="/#projects"
            className={`bg-ink px-4.5 py-3 font-medium text-paper hover:opacity-90 ${focusRing}`}
          >
            See my work
          </a>

          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link skips the scroll when the URL already ends in this #hash */}
          <a
            href="/#contact"
            className={`border border-ink px-4.5 py-3 font-medium text-ink hover:bg-ink hover:text-paper ${focusRing}`}
          >
            Send a message
          </a>
        </div>
      </div>

      <div className="relative flex h-120 items-end justify-center self-stretch @container-size md:h-144 lg:h-auto lg:justify-end">
        <div className="relative aspect-784/1400 h-[min(calc(100cqh-0.5rem),calc(100cqw*2.5))] lg:mr-[8cqw] lg:h-[min(calc(100cqh-3rem),calc(100cqw*2.3))] motion-safe:animate-lift">
          <div
            aria-hidden="true"
            className="absolute inset-x-[-1%] top-[8%] bottom-0 dark:overflow-hidden dark:bg-sheet"
          >
            <Image
              src="/wash-green.webp"
              alt=""
              width={800}
              height={800}
              loading="eager"
              className="absolute top-[-11%] left-[-14.7%] w-[133.3%] max-w-none"
            />
          </div>
          <Image
            src="/portrait-watercolor.webp"
            alt="Watercolor portrait of Biely Navarette"
            width={784}
            height={1400}
            preload
            className="relative h-full w-full"
          />

          {latest && (
            <div className="absolute bottom-6 left-1/2 w-70 -translate-x-1/2 border border-line bg-paper px-3.5 py-3 text-[0.8125rem] shadow-[4px_4px_0_var(--color-line)] lg:bottom-[10%] lg:left-0 motion-safe:animate-fade motion-safe:[animation-delay:500ms]">
              <span
                aria-hidden="true"
                className="absolute -top-2 left-1/2 h-4 w-14 -translate-x-1/2 -rotate-3 bg-accent/35"
              />
              <p className="font-mono text-xs tracking-wider text-muted uppercase">
                Certified · {formatMonth(latest.issued)}
              </p>
              <p className="mt-1 font-medium">{latest.name}</p>
              {next && (
                <p className="mt-0.5 text-xs text-muted">
                  Next: {next.name}, {next.target}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
