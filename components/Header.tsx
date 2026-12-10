"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/history/", label: "History" },
  { href: "/blog/", label: "Blog" },
  { href: "/library/", label: "Library" },
  { href: "/media/", label: "Media" },
  { href: "/lodges/", label: "Find a lodge" },
  { href: "/calendar/", label: "Calendar" },
  { href: "/photos/", label: "Photos" },
  { href: "/members/", label: "Our lodge" },
];

export default function Header() {
  const path = usePathname() ?? "/";
  const on = (href: string) => path === href || path.startsWith(href) || path === href.slice(0, -1);

  return (
    <header className="masthead">
      <div
        className="wrap"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.4rem 1.5rem",
          paddingTop: "0.7rem",
          paddingBottom: "0.7rem",
        }}
      >
        <Link href="/" className="brand" aria-label="Clark County Lodge No. 96, home">
          Clark County Lodge No. 96
        </Link>
        <nav aria-label="Site">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} aria-current={on(item.href) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/join/" className="join-link" aria-current={on("/join/") ? "page" : undefined}>
                Join
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
