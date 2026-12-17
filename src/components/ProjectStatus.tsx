import type { BuiltProject } from "@/data/site";

const statusLabel: Record<BuiltProject["status"], string> = {
  "in-progress": "In progress",
  shipped: "Shipped",
  archived: "Archived",
};

const statusDot: Record<BuiltProject["status"], string> = {
  "in-progress": "bg-accent",
  shipped: "bg-muted",
  archived: "border border-muted",
};

export default function ProjectStatus({
  status,
}: {
  status: BuiltProject["status"];
}) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-muted uppercase">
      <span
        aria-hidden="true"
        className={`size-1.75 rounded-full ${statusDot[status]}`}
      />
      {statusLabel[status]}
    </p>
  );
}
