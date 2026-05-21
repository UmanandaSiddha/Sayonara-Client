"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Icon from "@/components/Icon";

type Tier = {
  name: string;
  tagline: string;
  price: { monthly: number | string; yearly: number | string };
  cta: string;
  highlights: string[];
  featured?: boolean;
};

export default function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("yearly");

  const tiers: Tier[] = [
    {
      name: "Free",
      tagline: "For exploration and side projects",
      price: { monthly: 0, yearly: 0 },
      cta: "Start free",
      highlights: [
        "100k invocations / month",
        "1 GB vector storage",
        "All primitives",
        "Community support",
        "1 team member",
      ],
    },
    {
      name: "Pro",
      tagline: "For teams shipping production AI",
      price: { monthly: 49, yearly: 39 },
      cta: "Start 14-day trial",
      highlights: [
        "1M invocations / month (then $0.40 / 1k)",
        "50 GB vector storage",
        "All primitives + early access",
        "Email support (24h)",
        "10 team members",
        "Audit logs · SOC2 Type II",
        "Custom domains",
      ],
      featured: true,
    },
    {
      name: "Scale",
      tagline: "For high-throughput production",
      price: { monthly: 299, yearly: 249 },
      cta: "Talk to sales",
      highlights: [
        "Unlimited invocations",
        "1 TB vector storage",
        "Dedicated runtime · 99.99% SLA",
        "Slack + dedicated CSM",
        "Unlimited team members",
        "SSO · SAML · HIPAA",
        "Bring your own cloud",
      ],
    },
    {
      name: "Self-host",
      tagline: "Run Sayonara on your own infrastructure",
      price: { monthly: "free", yearly: "free" },
      cta: "View on GitHub",
      highlights: [
        "Apache 2.0 license",
        "Run on your hardware",
        "Full source access",
        "Community Discord",
        "Optional paid support",
      ],
    },
  ];

  return (
    <div data-screen-label="Pricing">
      <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid var(--line)" }}>
        <span
          className="glow-halo"
          style={{ width: 600, height: 300, background: "var(--accent)", top: -100, left: "50%", transform: "translateX(-50%)", opacity: 0.12 }}
        ></span>
        <Section style={{ padding: "72px 28px 56px", textAlign: "center", position: "relative" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>Pricing</div>
          <h1 style={{ marginTop: 14, fontSize: 64 }}>Pay for what you ship.</h1>
          <p style={{ color: "var(--fg-mute)", fontSize: 18, marginTop: 14, maxWidth: 600, margin: "14px auto 0" }}>
            Start free. Self-host forever. Scale on managed when you&apos;re ready.
          </p>

          <div style={{ display: "inline-flex", marginTop: 32, padding: 4, background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 8 }}>
            {(["monthly","yearly"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className="mono"
                style={{
                  padding: "6px 16px",
                  borderRadius: 5,
                  border: "none",
                  background: billing === b ? "var(--bg-3)" : "transparent",
                  color: billing === b ? "var(--fg)" : "var(--fg-mute)",
                  fontSize: 12,
                }}
              >
                {b}
                {b === "yearly" && <span style={{ color: "var(--accent)", marginLeft: 6 }}>−20%</span>}
              </button>
            ))}
          </div>
        </Section>
      </section>

      <Section style={{ padding: "48px 28px 96px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, alignItems: "stretch" }}>
          {tiers.map((t) => (
            <div
              key={t.name}
              className="card"
              style={{
                padding: 24,
                background: t.featured ? "linear-gradient(180deg, rgba(52,211,153,0.06), var(--bg-1))" : "var(--bg-1)",
                border: "1px solid " + (t.featured ? "rgba(52,211,153,0.4)" : "var(--line)"),
                position: "relative",
                display: "flex",
                flexDirection: "column",
                boxShadow: t.featured ? "0 0 24px var(--accent-glow)" : "none",
              }}
            >
              {t.featured && (
                <span
                  style={{
                    position: "absolute",
                    top: -10,
                    left: 24,
                    padding: "2px 8px",
                    background: "var(--accent)",
                    color: "#042a1d",
                    borderRadius: 999,
                    fontSize: 10,
                    fontFamily: "var(--font-mono)",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Most popular
                </span>
              )}
              <div className="mono" style={{ fontSize: 13, fontWeight: 500, color: t.featured ? "var(--accent)" : "var(--fg)" }}>{t.name}</div>
              <div style={{ color: "var(--fg-mute)", fontSize: 12.5, marginTop: 6, minHeight: 32 }}>{t.tagline}</div>

              <div style={{ marginTop: 20, paddingBottom: 18, borderBottom: "1px dashed var(--line)" }}>
                {typeof t.price[billing] === "number" ? (
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
                    <span style={{ fontSize: 36, fontWeight: 500, letterSpacing: "-0.03em" }}>${t.price[billing]}</span>
                    <span className="mono" style={{ color: "var(--fg-mute)", fontSize: 12 }}>/mo</span>
                  </div>
                ) : (
                  <div className="mono" style={{ fontSize: 28, color: "var(--fg)", letterSpacing: "-0.02em" }}>$0</div>
                )}
                <div className="mono" style={{ fontSize: 10.5, color: "var(--fg-faint)", marginTop: 2 }}>
                  {billing === "yearly" && typeof t.price.yearly === "number" && t.price.yearly > 0
                    ? `billed annually · $${(t.price.yearly as number) * 12}/yr`
                    : t.name === "Self-host"
                    ? "open source · forever"
                    : "free forever"}
                </div>
              </div>

              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8, marginTop: 18, fontSize: 13 }}>
                {t.highlights.map((h, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <Icon name="check" size={11} color={t.featured ? "var(--accent)" : "var(--fg-mute)"} strokeWidth={2.4} />
                    <span style={{ color: "var(--fg-2)" }}>{h}</span>
                  </div>
                ))}
              </div>

              <Link
                href={t.name === "Self-host" ? "/" : "/onboarding"}
                className={`btn ${t.featured ? "primary" : ""}`}
                style={{ marginTop: 20, justifyContent: "center", width: "100%" }}
              >
                {t.cta} {t.name === "Self-host" ? <Icon name="github" size={11} /> : <Icon name="arrowR" size={11} />}
              </Link>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 72 }}>
          <div className="section-label" style={{ marginBottom: 14 }}>Compare</div>
          <h2 style={{ marginBottom: 32 }}>Detailed feature comparison</h2>

          <div className="card" style={{ overflow: "hidden" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr repeat(4, 1fr)",
                padding: "14px 24px",
                background: "var(--bg-2)",
                borderBottom: "1px solid var(--line)",
              }}
            >
              <span></span>
              {["Free","Pro","Scale","Self-host"].map((t, i) => (
                <span key={t} className="mono" style={{ fontSize: 12, color: i === 1 ? "var(--accent)" : "var(--fg-2)" }}>
                  {t}
                </span>
              ))}
            </div>
            {([
              { group: "Limits", rows: [
                ["Monthly invocations", "100k", "1M", "Unlimited", "Self-set"],
                ["Vector storage", "1 GB", "50 GB", "1 TB", "Self-set"],
                ["Team seats", "1", "10", "Unlimited", "Unlimited"],
                ["Workflows", "5", "100", "Unlimited", "Unlimited"],
              ]},
              { group: "Features", rows: [
                ["All primitives", true, true, true, true],
                ["Visual workflow builder", true, true, true, true],
                ["Custom domains", false, true, true, "DIY"],
                ["Multi-region", false, false, true, "DIY"],
                ["Audit logs", false, true, true, "DIY"],
                ["BYO cloud", false, false, true, true],
              ]},
              { group: "Support", rows: [
                ["Community Discord", true, true, true, true],
                ["Email support", false, "24h", "4h", false],
                ["Dedicated Slack", false, false, true, false],
                ["SLA", false, "99.9%", "99.99%", false],
                ["SOC2 / HIPAA", false, "SOC2", "Both", "BYO"],
              ]},
            ] as { group: string; rows: (string | boolean)[][] }[]).map((grp) => (
              <Fragment key={grp.group}>
                <div
                  className="mono"
                  style={{
                    padding: "14px 24px 6px",
                    fontSize: 10,
                    color: "var(--fg-mute)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    background: "var(--bg-1)",
                  }}
                >
                  {grp.group}
                </div>
                {grp.rows.map((row, i) => (
                  <div
                    key={i}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1.4fr repeat(4, 1fr)",
                      padding: "10px 24px",
                      borderTop: "1px dashed var(--line)",
                      fontSize: 13,
                      alignItems: "center",
                      background: "var(--bg-1)",
                    }}
                  >
                    <span style={{ color: "var(--fg-2)" }}>{row[0]}</span>
                    {row.slice(1).map((v, j) => (
                      <span key={j} className="mono" style={{ fontSize: 12, color: j === 1 ? "var(--fg)" : "var(--fg-mute)" }}>
                        {v === true ? (
                          <Icon name="check" size={12} color="var(--accent)" />
                        ) : v === false ? (
                          <span style={{ color: "var(--fg-faint)" }}>—</span>
                        ) : (
                          v
                        )}
                      </span>
                    ))}
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 80, display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: 48, alignItems: "flex-start" }}>
          <div>
            <div className="section-label">FAQ</div>
            <h2 style={{ marginTop: 14 }}>Common questions.</h2>
            <p style={{ color: "var(--fg-mute)", marginTop: 12 }}>
              Don&apos;t see your question? <a style={{ color: "var(--accent)", cursor: "pointer" }}>Ask on Discord →</a>
            </p>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 1,
              background: "var(--line)",
              border: "1px solid var(--line)",
              borderRadius: 10,
              overflow: "hidden",
            }}
          >
            {[
              ["What counts as an 'invocation'?", "Each call to a primitive — one rag-pipeline query, one workflow.run, one vector.search. Cached responses don't count."],
              ["Can I switch between managed and self-host?", "Yes. The runtime and SDK are identical. Same code, same primitives, just point to a different endpoint."],
              ["Is there really no vendor lock-in?", "Every primitive is open source, the runtime is open source, and you own the code sayonara add generates. Walk away anytime."],
              ["What's the difference between Pro and Scale?", "Pro is multi-tenant on our managed cloud. Scale gets you dedicated runtime, multi-region, and an SLA. Both same API."],
              ["Do you offer startup discounts?", "Yes — 50% off Pro for 12 months for YC, Techstars, and a16z portfolio. Email startups@sayonara.dev."],
            ].map(([q, a], i) => (
              <details key={i} style={{ background: "var(--bg-1)", padding: "16px 20px" }}>
                <summary style={{ cursor: "pointer", fontWeight: 500, fontSize: 14, listStyle: "none", display: "flex", alignItems: "center" }}>
                  <span style={{ flex: 1 }}>{q}</span>
                  <Icon name="plus" size={12} color="var(--fg-mute)" />
                </summary>
                <div style={{ color: "var(--fg-mute)", marginTop: 8, fontSize: 13.5, lineHeight: 1.6 }}>{a}</div>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
