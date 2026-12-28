"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { turnstileSiteKey, turnstilePublicTestKey } from "@/data/site";

declare global {
  interface Window {
    turnstile?: {
      render: (box: HTMLElement, options: Record<string, string>) => string;
      remove: (widgetId: string) => void;
    };
  }
}

// Cloudflare's spam check. It adds a hidden "cf-turnstile-response" field to
// the form, and only shows itself when it needs the visitor to do something
export default function Turnstile() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const { turnstile } = window;
    if (!ready || !turnstile || !boxRef.current) return;

    const isLocal = window.location.hostname === "localhost";
    const widgetId = turnstile.render(boxRef.current, {
      sitekey: isLocal ? turnstilePublicTestKey : turnstileSiteKey,
      appearance: "interaction-only",
      theme: "light",
      size: window.innerWidth < 375 ? "compact" : "normal",
    });
    return () => turnstile.remove(widgetId);
  }, [ready]);

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onReady={() => setReady(true)}
      />
      <div ref={boxRef} />
    </>
  );
}
