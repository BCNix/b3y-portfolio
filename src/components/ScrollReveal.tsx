"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Marks each [data-reveal] element with data-shown the first time it
// scrolls into view, which starts its CSS animation. Runs again after
// every page change, so new pages get watched too.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.setAttribute("data-reveal-on", "");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-shown", "");
          observer.unobserve(entry.target); // once is enough
        }
      },
      // Wait until it's 10% clear of the bottom edge, so you see it happen
      { rootMargin: "0px 0px -10% 0px" },
    );

    document
      .querySelectorAll("[data-reveal]:not([data-shown])")
      .forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
