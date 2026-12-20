import { readFileSync } from "node:fs";
import path from "node:path";

export type DebugEntry = {
  number: number; // position in the log: #1 is the oldest
  date: string;
  title: string;
  kind: "real" | "deliberate";
  symptom: string;
  rootCause: string;
  fix: string;
  lesson: string;
};

// Parses a debug log (src/content/debug-log/*.md). Runs at BUILD time only (it reads from disk),
// so never import this from a "use client" component.
export function readDebugLog(file: string): DebugEntry[] {
  const text = readFileSync(path.join(process.cwd(), file), "utf8");

  // Each entry starts with "## "; the part before the first one is the "# Debug Log" title
  const sections = text.split(/^## /m).slice(1);

  return sections.map((section, index) => {
    const [heading, ...lines] = section.split("\n");

    // "2026-12-02: Some title (deliberate break)"
    const match = heading.match(/^(\d{4}-\d{2}-\d{2}): (.+?)\s*$/);
    if (!match) throw new Error(`${file}: bad heading "## ${heading}"`);
    const [, date, rawTitle] = match;

    const kind = rawTitle.endsWith("(deliberate break)")
      ? "deliberate"
      : "real";
    const title = rawTitle
      .replace(/\s*\(deliberate break\)$/, "")
      .replace(/\.$/, "");

    // "- **Symptom:** text" → fields.get("Symptom") === "text"
    const fields = new Map<string, string>();
    for (const line of lines) {
      const field = line.match(/^- \*\*(.+?):\*\* (.+)$/);
      if (field) fields.set(field[1], field[2]);
    }

    const get = (name: string) => {
      const value = fields.get(name);
      if (!value)
        throw new Error(`${file}: "${title}" is missing **${name}:**`);
      return value;
    };

    return {
      number: index + 1,
      date,
      title,
      kind,
      symptom: get("Symptom"),
      rootCause: get("Root cause"),
      fix: get("Fix"),
      lesson: get("Lesson / next time"),
    };
  });
}
