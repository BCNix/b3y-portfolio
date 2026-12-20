"use client";

import { useState } from "react";
import PinnedSheet from "@/components/ui/PinnedSheet";
import PortfolioArchitecture, {
  type DiagramPath,
} from "@/components/projects/architecture/PortfolioArchitecture";

const options: { value: DiagramPath; label: string }[] = [
  { value: "request", label: "How a visit works" },
  { value: "deploy", label: "How a deploy works" },
  { value: "both", label: "Both" },
];

const code = "font-mono text-sm text-ink";

const captions: Record<DiagramPath, React.ReactNode> = {
  request: (
    <>
      A visitor&apos;s request reaches one Worker at the edge. Pages come from
      static assets; <code className={code}>/api/*</code> goes to the contact
      API, which emails me through Email Routing.
    </>
  ),
  deploy: (
    <>
      A push to <code className={code}>main</code> runs GitHub Actions: build,
      lint, type-check. Wrangler deploys the Worker and assets together;
      Terraform manages DNS.
    </>
  ),
  both: "Both paths: what visitors hit at the edge, and how a commit gets there.",
};

export default function PortfolioArchitectureFigure() {
  const [path, setPath] = useState<DiagramPath>("request");

  return (
    <section
      aria-labelledby="figure-title"
      className="border-t border-line pt-10"
    >
      <div className="flex flex-wrap items-center justify-between gap-6">
        <h2
          id="figure-title"
          className="font-mono text-xs tracking-wider text-muted uppercase"
        >
          Fig. 1 · Architecture
        </h2>

        <div
          role="group"
          aria-label="Highlight a path"
          className="flex border border-muted"
        >
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={path === option.value}
              onClick={() => setPath(option.value)}
              className="cursor-pointer border-l border-muted px-3.5 py-2.25 text-[0.9375rem] text-muted first:border-l-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <PinnedSheet size="large" className="mt-5" label="Architecture diagram">
        <PortfolioArchitecture path={path} />
      </PinnedSheet>

      <p
        aria-live="polite"
        className="mx-auto mt-1 max-w-180 text-center text-[1.0625rem] leading-[1.55] text-muted"
      >
        {captions[path]}
      </p>
    </section>
  );
}
