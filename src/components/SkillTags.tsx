import { skills } from "@/data/site";

export default function SkillTags() {
  return (
    <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((group) => (
        <div key={group.name}>
          <h4 className="font-mono text-xs tracking-wider text-muted uppercase">
            {group.name}
          </h4>
          <ul
            aria-label={group.name}
            className="mt-3.5 flex flex-wrap gap-x-2 gap-y-2.5"
          >
            {group.items.map((item) => (
              <li
                key={item}
                data-pigment={group.pigment}
                className="painted-tag px-3 py-1.5 text-[0.9rem]"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
