"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  match?: string;
  className: string;
  children: ReactNode;
};

export default function NavLink({
  href,
  match,
  className,
  children,
}: NavLinkProps) {
  const pathname = usePathname();
  const isCurrent = match ? pathname.startsWith(match) : false;

  return (
    <Link
      href={href}
      className={className}
      aria-current={isCurrent ? "true" : undefined}
    >
      {children}
    </Link>
  );
}
