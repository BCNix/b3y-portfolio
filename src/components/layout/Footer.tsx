import Link from "next/link";
import { profile } from "@/data/site";
import PaintedWord from "@/components/ui/PaintedWord";

const term = "font-mono text-xs tracking-wider uppercase";

const linkClass =
  "relative py-0.5 opacity-85 transition-opacity hover:opacity-100 " +
  "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-accent " +
  "after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100";

const elsewhere = [
  ...profile.links.map((link) => ({ ...link, note: "opens in a new tab" })),
  { label: "Résumé", href: "/resume.pdf", note: "PDF, opens in a new tab" },
];

export default function Footer() {
  return (
    <footer className="ink-band">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-8">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.6fr_1fr_1fr_1.4fr]">
          {/* Sign-off: full width on phones */}
          <div className="col-span-2 lg:col-span-1">
            <p className="text-[clamp(1.75rem,3vw,2.25rem)] leading-tight tracking-tight">
              Thanks for <PaintedWord>reading</PaintedWord>.
            </p>
            <p className="mt-4 flex items-center gap-2.5 opacity-70">
              <span
                aria-hidden="true"
                className="flex size-7.5 items-center justify-center border-[1.5px] border-current font-mono text-xs"
              >
                b<span className="text-accent">n</span>
              </span>
              {profile.name} · Victoria, BC
            </p>
          </div>

          <nav aria-label="Footer">
            <p className={`${term} opacity-60`}>Site</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/projects/" className={linkClass}>
                  Projects
                </Link>
              </li>
              <li>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link skips the scroll when the URL already ends in this #hash */}
                <a href="/#about" className={linkClass}>
                  About
                </a>
              </li>
              <li>
                {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link skips the scroll when the URL already ends in this #hash */}
                <a href="/#contact" className={linkClass}>
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className={`${term} opacity-60`}>Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {elsewhere.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> ({link.note})</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Email: full width on phones */}
          <div className="col-span-2 lg:col-span-1">
            <p className={`${term} opacity-60`}>Email</p>
            <p className="mt-4">
              <a href={`mailto:${profile.email}`} className={linkClass}>
                {profile.email}
              </a>
            </p>
          </div>
        </div>

        <div
          className={`${term} mt-14 flex flex-wrap justify-between gap-4 border-t border-white/15 pt-6`}
        >
          <p className="opacity-60">
            &copy; {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#top" className={`tap-target ${linkClass}`}>
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
