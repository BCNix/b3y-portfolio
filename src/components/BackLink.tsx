"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

// True once the visitor has moved between pages inside the site
let navigatedInApp = false;

// Mounted once in the layout: notices every client-side page change.
export function NavigationTracker() {
  const pathname = usePathname();
  const firstPath = useRef(pathname);

  useEffect(() => {
    if (pathname !== firstPath.current) navigatedInApp = true;
  }, [pathname]);

  return null;
}

type BackLinkProps = {
  fallback: string;
  className?: string;
  children: React.ReactNode;
};

// Goes back to the previous page on this site. If the visitor arrived
// from somewhere else (Google, LinkedIn, a typed URL), it follows
// `fallback` instead of sending them off the site.
export default function BackLink({
  fallback,
  className,
  children,
}: BackLinkProps) {
  const router = useRouter();

  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    // Cmd/Ctrl/Shift-click: let the browser open the fallback in a new tab
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0)
      return;

    const cameFromThisSite =
      navigatedInApp || document.referrer.startsWith(window.location.origin);
    if (!cameFromThisSite) return;

    event.preventDefault();
    router.back();
  }

  return (
    <Link href={fallback} onClick={handleClick} className={className}>
      {children}
    </Link>
  );
}
