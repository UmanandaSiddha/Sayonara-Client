"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { BrandMark } from "./Logo";

const items = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  { href: "/components", label: "Components", match: (p: string) => p.startsWith("/components") },
  { href: "/docs", label: "Docs", match: (p: string) => p.startsWith("/docs") },
  { href: "/templates", label: "Templates", match: (p: string) => p.startsWith("/templates") },
  { href: "/pricing", label: "Pricing", match: (p: string) => p.startsWith("/pricing") },
  { href: "/changelog", label: "Changelog", match: (p: string) => p.startsWith("/changelog") },
];

export default function TopNav() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/onboarding")) return null;

  const openCmdk = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-cmdk"));
    }
  };

  return (
    <nav className="topnav">
      <Link href="/" style={{ cursor: "pointer" }}>
        <BrandMark />
      </Link>
      <div className="links">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className={it.match(pathname) ? "active" : ""}>
            {it.label}
          </Link>
        ))}
      </div>
      <div className="spacer"></div>
      <div className="search" onClick={openCmdk} role="button" tabIndex={0}>
        <Icon name="search" size={12} />
        <span>Search docs, components…</span>
        <span className="kbd">⌘K</span>
      </div>
      <Link className="btn ghost sm" href="/dashboard">
        <Icon name="chart" size={12} /> Dashboard
      </Link>
      <Link className="btn sm" href="/onboarding">
        <Icon name="github" size={12} /> Sign in
      </Link>
      <Link className="btn primary sm" href="/onboarding">
        Start free →
      </Link>
    </nav>
  );
}
