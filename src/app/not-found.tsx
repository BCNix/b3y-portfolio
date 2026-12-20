import type { Metadata } from "next";
import Link from "next/link";
import PaintedWord from "@/components/ui/PaintedWord";
import PinnedSheet from "@/components/ui/PinnedSheet";
import { buttonPrimary, buttonSecondary } from "@/lib/buttons";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 py-10 sm:px-8 lg:grid-cols-2"
    >
      <div>
        <p className="font-mono text-xs tracking-wider text-muted uppercase">
          <span className="text-accent">404</span> · Page not found
        </p>
        <h1 className="my-4.5 text-[2.875rem] leading-[1.04] tracking-[-0.035em] md:text-[4.25rem]">
          This page hasn&apos;t been <PaintedWord>drawn</PaintedWord> yet.
        </h1>
        <p className="max-w-140 text-[1.3125rem] leading-normal text-muted">
          The link may be old, or there might be a typo in the address.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          <Link href="/projects/" className={buttonPrimary}>
            See all projects
          </Link>
          <Link href="/" className={buttonSecondary}>
            Go to the home page
          </Link>
        </div>
      </div>

      <PinnedSheet
        number={404}
        caption="Not drawn yet"
        blank
        className="sm:px-14 sm:py-16"
      >
        <span aria-hidden="true" className="blank-mark">
          ?
        </span>
      </PinnedSheet>
    </main>
  );
}
