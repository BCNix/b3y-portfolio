import type { DebugEntry } from "@/lib/debugLog";
import PaintedWord from "@/components/PaintedWord";
import SectionHeading from "@/components/SectionHeading";

const SHOWN = 6;

const badge: Record<DebugEntry["kind"], { label: string; pigment: string }> = {
  real: { label: "Real bug", pigment: "burnt-sienna" },
  deliberate: { label: "Deliberate break", pigment: "yellow-ochre" },
};

const term = "font-mono text-xs tracking-wider text-muted uppercase";

// `code` in the Markdown → <code> on the page
function withCode(text: string) {
  return text.split(/`([^`]+)`/).map((part, i) =>
    i % 2 === 1 ? (
      <code key={i} className="font-mono text-[0.88em]">
        {part}
      </code>
    ) : (
      part
    ),
  );
}

// The card shows only the lesson's first sentence; the rest is in the file
const firstSentence = (text: string) => text.split(/(?<=\.)\s/)[0];

type DebugLogProps = {
  entries: DebugEntry[];
  fullLogUrl?: string;
};

export default function DebugLog({ entries, fullLogUrl }: DebugLogProps) {
  // Newest first, at most SHOWN cards
  const shown = entries.slice(-SHOWN).reverse();

  return (
    <section aria-labelledby="log-title" className="mt-28">
      <SectionHeading number="04" label="Debug log" id="log-title">
        What <PaintedWord>broke</PaintedWord>, and what I learned.
      </SectionHeading>

      <ol className="mt-12 grid items-start gap-x-5 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((entry) => (
          <li key={entry.number} className="debug-card">
            <span aria-hidden="true" className="pinned-tape" />
            <details>
              <summary className="flex flex-col gap-2 px-5.5 pt-6 pb-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
                <span className={term}>
                  #{entry.number} · {entry.date}
                </span>
                <span
                  data-pigment={badge[entry.kind].pigment}
                  className="painted-tag self-start px-2 py-0.75 font-mono text-[0.65625rem] tracking-wider uppercase"
                >
                  {badge[entry.kind].label}
                </span>
                <span className="text-[1.1875rem] leading-[1.3] font-medium">
                  {withCode(entry.title)}
                </span>
                <span className="text-base leading-normal text-muted">
                  {withCode(firstSentence(entry.lesson))}
                </span>
                <span
                  className={`mt-1.5 flex justify-between ${term} text-accent!`}
                >
                  Read the entry{" "}
                  <span aria-hidden="true" className="debug-toggle">
                    +
                  </span>
                </span>
              </summary>

              <dl className="mx-5.5 border-t border-dashed border-line pt-4 pb-5.5">
                <dt className={term}>Symptom</dt>
                <dd className="mt-1 text-[0.9375rem] leading-normal">
                  {withCode(entry.symptom)}
                </dd>
                <dt className={`mt-3 ${term}`}>Root cause</dt>
                <dd className="mt-1 text-[0.9375rem] leading-normal">
                  {withCode(entry.rootCause)}
                </dd>
                <dt className={`mt-3 ${term}`}>Fix</dt>
                <dd className="mt-1 text-[0.9375rem] leading-normal">
                  {withCode(entry.fix)}
                </dd>
              </dl>
            </details>
          </li>
        ))}
      </ol>

      {fullLogUrl && (
        <a
          href={fullLogUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex gap-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          Read the full debug log on GitHub
          <span aria-hidden="true" className="text-accent">
            ↗
          </span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </section>
  );
}
