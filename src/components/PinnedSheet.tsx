type PinnedSheetProps = {
  number: number;
  caption: string;
  flip?: boolean;
  blank?: boolean;
  className?: string;
  children: React.ReactNode;
};

function DraftingGuides({ height }: { height: string }) {
  return (
    <svg
      aria-hidden="true"
      className="drafting-guides"
      viewBox="0 0 600 440"
      preserveAspectRatio="none"
    >
      <path d="M0 96H600M0 352H600M70 0V440M532 0V440" />
      <path className="tick" d="M70 30v12M532 30v12M70 30H532" />
      <text x="301" y="24">
        460
      </text>
      <path className="tick" d="M560 96h12M560 352h12M566 96V352" />
      <text x="580" y="228" transform="rotate(90 580 228)">
        {height}
      </text>
      <circle cx="70" cy="96" r="9" />
      <circle cx="532" cy="352" r="9" />
    </svg>
  );
}

export default function PinnedSheet({
  number,
  caption,
  flip = false,
  blank = false,
  className = "",
  children,
}: PinnedSheetProps) {
  return (
    <div
      className={`pinned ${className}`}
      data-flip={flip || undefined}
      data-blank={blank || undefined}
    >
      <DraftingGuides height={blank ? "?" : "340"} />
      <figure className="pinned-paper">
        {!blank && (
          <>
            <span aria-hidden="true" className="pinned-tape" />
            <span
              aria-hidden="true"
              className="pinned-tape pinned-tape-bottom"
            />
          </>
        )}
        {children}
        <figcaption>
          Fig. {number} · {caption}
        </figcaption>
      </figure>
    </div>
  );
}
