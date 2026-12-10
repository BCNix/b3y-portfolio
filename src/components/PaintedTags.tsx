import type { StackItem } from "@/data/site";

type PaintedTagsProps = {
  stack: StackItem[];
  className?: string;
};

export default function PaintedTags({
  stack,
  className = "",
}: PaintedTagsProps) {
  return (
    <ul
      aria-label="Tech stack"
      className={`flex flex-wrap gap-x-2 gap-y-2.5 ${className}`}
    >
      {stack.map((item) => (
        <li
          key={item.name}
          data-pigment={item.pigment}
          className="painted-tag px-3 py-1.5 text-[0.8rem]"
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
}
