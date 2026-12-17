import NavLink from "@/components/NavLink";
import { profile } from "@/data/site";

const navItems = [
  { label: "Projects", href: "/#projects", match: "/projects/" },
  { label: "About", href: "/#about" },
];

const linkClass =
  "relative py-1.5 text-muted transition-colors hover:text-ink " +
  "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent " +
  "after:origin-left after:scale-x-0 after:transition-transform hover:after:scale-x-100 " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent " +
  "aria-[current=true]:text-ink aria-[current=true]:after:scale-x-100";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 px-4 pt-3 sm:flex-nowrap sm:px-8 sm:py-4">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link does nothing when you're already on "/", so the logo wouldn't scroll back to the top */}
        <a
          href="/"
          className="flex flex-1 items-center gap-2.5 font-medium text-ink sm:flex-none"
        >
          <span
            aria-hidden="true"
            className="flex size-7.5 items-center justify-center border-[1.5px] border-ink font-mono text-xs"
          >
            b<span className="text-accent">n</span>
          </span>
          {profile.name}
        </a>

        <nav
          aria-label="Main"
          className="order-last -mx-4 mt-3 w-[calc(100%+2rem)] border-t border-line px-4 sm:order-0 sm:mx-0 sm:mt-0 sm:ml-auto sm:w-auto sm:border-0 sm:px-0"
        >
          <ul className="flex h-11 items-center gap-6 sm:h-auto sm:gap-7">
            {navItems.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  match={item.match}
                  className={linkClass}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Résumé <span aria-hidden="true">↗</span>
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- Link skips the scroll when the URL already ends in this #hash */}
        <a
          href="/#contact"
          className="bg-ink px-3.5 py-2 text-sm font-medium text-paper hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:px-4 sm:text-[15px]"
        >
          Contact
        </a>
      </div>
    </header>
  );
}
