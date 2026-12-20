type SheetSize = "card" | "large";

type PinnedSheetProps = {
  number?: number;
  caption?: string;
  flip?: boolean;
  blank?: boolean;
  size?: SheetSize;
  className?: string;
  label?: string;
  children: React.ReactNode;
};

type Guides = {
  viewBox: string;
  lines: string;
  widthTick: string;
  width: { x: number; y: number; label: string };
  heightTick: string;
  height: { x: number; y: number; label: string };
  marks: [number, number][];
};

const guides: Record<SheetSize, Guides> = {
  card: {
    viewBox: "0 0 600 440",
    lines: "M0 96H600M0 352H600M70 0V440M532 0V440",
    widthTick: "M70 30v12M532 30v12M70 30H532",
    width: { x: 301, y: 24, label: "460" },
    heightTick: "M560 96h12M560 352h12M566 96V352",
    height: { x: 580, y: 228, label: "340" },
    marks: [
      [70, 96],
      [532, 352],
    ],
  },
  large: {
    viewBox: "0 0 1000 560",
    lines: "M0 70H1000M0 500H1000M60 0V560M940 0V560",
    widthTick: "M60 26v12M940 26v12M60 32H940",
    width: { x: 500, y: 22, label: "820" },
    heightTick: "M966 70h12M966 500h12M972 70V500",
    height: { x: 990, y: 285, label: "330" },
    marks: [
      [60, 70],
      [940, 500],
    ],
  },
};

function DraftingGuides({ size, blank }: { size: SheetSize; blank: boolean }) {
  const g = guides[size];

  return (
    <svg
      aria-hidden="true"
      className="drafting-guides"
      viewBox={g.viewBox}
      preserveAspectRatio="none"
    >
      <path d={g.lines} />
      <path className="tick" d={g.widthTick} />
      <text x={g.width.x} y={g.width.y}>
        {g.width.label}
      </text>
      <path className="tick" d={g.heightTick} />
      <text
        x={g.height.x}
        y={g.height.y}
        transform={`rotate(90 ${g.height.x} ${g.height.y})`}
      >
        {blank ? "?" : g.height.label}
      </text>
      {g.marks.map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="9" />
      ))}
    </svg>
  );
}

export default function PinnedSheet({
  number,
  caption,
  size = "card",
  flip = false,
  blank = false,
  className = "",
  label,
  children,
}: PinnedSheetProps) {
  return (
    <div
      className={`pinned ${className}`}
      data-flip={flip || undefined}
      data-size={size}
      data-blank={blank || undefined}
      role={label ? "region" : undefined}
      aria-label={label}
      tabIndex={label ? 0 : undefined}
    >
      <DraftingGuides size={size} blank={blank} />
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
        {number !== undefined && caption && (
          <figcaption>
            Fig. {number} · {caption}
          </figcaption>
        )}
      </figure>
    </div>
  );
}
