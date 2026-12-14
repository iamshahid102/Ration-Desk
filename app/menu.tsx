"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", text: "Home" },
  { href: "/families", text: "Families" },
  { href: "/stock", text: "Stock" },
  { href: "/distribution", text: "Distribution" },
  { href: "/report", text: "Report" },
];

/** The top of every screen and its menu (U1, U23). The open link is marked. */
export function Menu() {
  const pathname = usePathname();

  return (
    <nav className="menu" aria-label="Main">
      {LINKS.map((link) => {
        const open = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={open ? "menu-link menu-link-active" : "menu-link"}
            aria-current={open ? "page" : undefined}
          >
            {link.text}
          </Link>
        );
      })}
    </nav>
  );
}
