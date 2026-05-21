"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { BrandMark } from "./Logo";

const columns: { h: string; items: [string, string][] }[] = [
  { h: "Product", items: [["Components","/components"],["Templates","/templates"],["Pricing","/pricing"],["Changelog","/changelog"]] },
  { h: "Developers", items: [["Docs","/docs"],["CLI","/docs"],["API reference","/docs"],["Status","/dashboard"]] },
  { h: "Resources", items: [["Blog","/changelog"],["Community","/"],["Contributors","/"],["Templates","/templates"]] },
  { h: "Company", items: [["About","/"],["Careers","/"],["Security","/"],["Terms","/"]] },
];

export default function Footer() {
  const pathname = usePathname() || "/";
  if (pathname.startsWith("/onboarding")) return null;
  // Dashboard and workflow render as full-app layouts — skip the marketing footer there.
  if (pathname.startsWith("/dashboard") || pathname.startsWith("/workflow")) return null;

  return (
    <footer style={{ borderTop: "1px solid var(--line)", padding: "56px 28px 28px", background: "var(--bg-0)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 48 }}>
        <div>
          <BrandMark />
          <p style={{ color: "var(--fg-mute)", marginTop: 16, maxWidth: 280, fontSize: 13 }}>
            Composable backend primitives for AI-native systems. Built by engineers, for engineers.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 20, color: "var(--fg-mute)" }}>
            <Icon name="github" size={16} />
            <Icon name="discord" size={16} />
            <Icon name="external" size={16} />
          </div>
        </div>
        {columns.map((col, i) => (
          <div key={i}>
            <div className="mono" style={{ color: "var(--fg-mute)", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>
              {col.h}
            </div>
            {col.items.map(([label, href]) => (
              <Link
                key={label}
                href={href}
                style={{ display: "block", padding: "5px 0", fontSize: 13, color: "var(--fg-2)", cursor: "pointer" }}
              >
                {label}
              </Link>
            ))}
          </div>
        ))}
      </div>
      <div
        style={{
          maxWidth: 1280,
          margin: "48px auto 0",
          paddingTop: 24,
          borderTop: "1px solid var(--line)",
          display: "flex",
          justifyContent: "space-between",
          color: "var(--fg-faint)",
          fontSize: 12,
        }}
      >
        <span className="mono">© 2026 Sayonara Labs · Apache 2.0</span>
        <span className="mono">v0.42.1</span>
      </div>
    </footer>
  );
}
