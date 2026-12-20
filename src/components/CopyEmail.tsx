"use client";

import { useRef, useState } from "react";

type CopyState = "idle" | "copied" | "selected";

export default function CopyEmail({ address }: { address: string }) {
  const [state, setState] = useState<CopyState>("idle");
  const linkRef = useRef<HTMLAnchorElement>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setState("copied");
    } catch {
      // Some browsers block clipboard access. Highlight the address
      // instead so it can be copied by hand.
      if (linkRef.current) getSelection()?.selectAllChildren(linkRef.current);
      setState("selected");
    }
    setTimeout(() => setState("idle"), 2500);
  }

  return (
    <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-line pt-4">
      <a
        ref={linkRef}
        href={`mailto:${address}`}
        className="border-b border-line pb-0.5 text-[1.3125rem] hover:border-ink"
      >
        {address}
      </a>
      <button
        type="button"
        onClick={copy}
        className="tap-target font-mono text-xs tracking-wider text-muted uppercase hover:text-ink"
      >
        {state === "copied"
          ? "Copied ✓"
          : state === "selected"
            ? "Selected"
            : "Copy"}
      </button>
      <span role="status" className="sr-only">
        {state === "copied"
          ? "Email address copied"
          : state === "selected"
            ? "Email address selected"
            : ""}
      </span>
    </div>
  );
}
