"use client";

import { useState } from "react";
import Section from "@/components/Section";
import Icon from "@/components/Icon";
import type { IconName } from "@/types/icons";

type Template = {
  name: string;
  cat: "AI" | "SaaS" | "Workflow" | "Infra";
  stack: "Next.js" | "TypeScript" | "Python";
  desc: string;
  uses: number;
  author: string;
  featured?: boolean;
  icon: IconName;
};

const TEMPLATES: Template[] = [
  { name: "RAG over GitHub repo", cat: "AI", stack: "Next.js", desc: "Index any GitHub repository and chat with its code. Structure-aware chunking.", uses: 2840, author: "sayonara", featured: true, icon: "github" },
  { name: "Customer support copilot", cat: "AI", stack: "Next.js", desc: "Full RAG-powered support agent with ticket routing and human handoff.", uses: 1920, author: "sayonara", icon: "users" },
  { name: "Multi-tenant SaaS starter", cat: "SaaS", stack: "Next.js", desc: "Auth + billing + RBAC + audit log. Production patterns built in.", uses: 4202, author: "sayonara", icon: "package", featured: true },
  { name: "Notion → RAG ingestion", cat: "AI", stack: "Python", desc: "Sync a Notion workspace into a vector store on a cron. Idempotent.", uses: 1140, author: "ymorin", icon: "book" },
  { name: "AI workflow automation", cat: "Workflow", stack: "TypeScript", desc: "Cron-triggered workflows that read your inbox, summarize, and route.", uses: 920, author: "sayonara", icon: "workflow" },
  { name: "Agentic browser controller", cat: "AI", stack: "Python", desc: "Playwright-driven web agent with tool calling and memory.", uses: 720, author: "elr0nd", icon: "ai" },
  { name: "Webhook event router", cat: "Infra", stack: "TypeScript", desc: "Receive, filter, transform, fan-out webhooks with retries and DLQ.", uses: 520, author: "sayonara", icon: "plug" },
  { name: "Semantic API rate-limiter", cat: "Infra", stack: "TypeScript", desc: "Per-prompt-pattern rate limiting, not just per-IP. Cuts abuse 90%.", uses: 410, author: "kiyani", icon: "shield" },
  { name: "Voice-first transcription pipeline", cat: "AI", stack: "Python", desc: "Whisper → diarization → summary → store. Realtime or batch.", uses: 680, author: "sayonara", icon: "spark" },
];

export default function TemplatesPage() {
  const [cat, setCat] = useState<"All" | Template["cat"]>("All");
  const [stack, setStack] = useState<"All" | Template["stack"]>("All");

  const filtered = TEMPLATES.filter(
    (t) => (cat === "All" || t.cat === cat) && (stack === "All" || t.stack === stack)
  );

  const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z-]/g, "");

  return (
    <div data-screen-label="Templates">
      <section style={{ borderBottom: "1px solid var(--line)", position: "relative", overflow: "hidden" }}>
        <span
          className="glow-halo"
          style={{ width: 500, height: 250, background: "var(--violet)", top: -100, right: "10%", opacity: 0.12 }}
        ></span>
        <Section style={{ padding: "56px 28px 40px", position: "relative" }}>
          <div className="section-label">Marketplace</div>
          <h1 style={{ marginTop: 14, fontSize: 56 }}>Templates &amp; starter kits.</h1>
          <p style={{ color: "var(--fg-mute)", fontSize: 17, marginTop: 12, maxWidth: 620 }}>
            Production-ready scaffolds. Clone with one command, deploy in minutes. Every template open source.
          </p>
          <div
            className="mono"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              marginTop: 24,
              padding: "8px 14px",
              border: "1px solid var(--line)",
              background: "var(--bg-1)",
              borderRadius: 8,
              fontSize: 13,
            }}
          >
            <span style={{ color: "var(--fg-faint)" }}>$</span>
            <span>
              <span style={{ color: "var(--accent)" }}>npx</span> sayonara new --template rag-github
            </span>
          </div>
        </Section>
      </section>

      <Section style={{ padding: "32px 28px 96px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
            marginBottom: 32,
            paddingBottom: 18,
            borderBottom: "1px solid var(--line)",
          }}
        >
          <div style={{ display: "flex", gap: 4 }}>
            {(["All","AI","SaaS","Workflow","Infra"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className="mono"
                style={{
                  padding: "5px 12px",
                  borderRadius: 6,
                  border: "1px solid " + (cat === c ? "var(--line-3)" : "transparent"),
                  background: cat === c ? "var(--bg-2)" : "transparent",
                  color: cat === c ? "var(--fg)" : "var(--fg-mute)",
                  fontSize: 12,
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--fg-mute)", fontSize: 12 }}>
            <span className="mono">stack:</span>
            <select
              value={stack}
              onChange={(e) => setStack(e.target.value as typeof stack)}
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                color: "var(--fg)",
                padding: "4px 8px",
                borderRadius: 5,
                fontSize: 12,
                fontFamily: "var(--font-mono)",
              }}
            >
              <option value="All">All</option>
              <option value="Next.js">Next.js</option>
              <option value="TypeScript">TypeScript</option>
              <option value="Python">Python</option>
            </select>
          </div>
          <span style={{ flex: 1 }}></span>
          <span className="mono" style={{ color: "var(--fg-faint)", fontSize: 12 }}>{filtered.length} templates</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {filtered.map((t) => (
            <div key={t.name} className="card hover" style={{ overflow: "hidden", cursor: "pointer", position: "relative" }}>
              <div
                className="placeholder-img"
                style={{
                  height: 140,
                  borderRadius: 0,
                  borderLeft: "none",
                  borderRight: "none",
                  borderTop: "none",
                  background: t.featured
                    ? `repeating-linear-gradient(135deg, rgba(52,211,153,0.06), rgba(52,211,153,0.06) 8px, rgba(52,211,153,0.02) 8px, rgba(52,211,153,0.02) 16px)`
                    : `repeating-linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.03) 8px, rgba(255,255,255,0.015) 8px, rgba(255,255,255,0.015) 16px)`,
                  position: "relative",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: 12,
                    left: 12,
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: "var(--bg-1)",
                    border: "1px solid var(--line)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--accent)",
                  }}
                >
                  <Icon name={t.icon} size={16} />
                </span>
                {t.featured && (
                  <span style={{ position: "absolute", top: 12, right: 12 }} className="tag accent">
                    <Icon name="star" size={9} /> featured
                  </span>
                )}
              </div>
              <div style={{ padding: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                  <span className="tag" style={{ fontSize: 10 }}>{t.cat}</span>
                  <span className="tag" style={{ fontSize: 10 }}>{t.stack}</span>
                </div>
                <div style={{ fontWeight: 500, fontSize: 16 }}>{t.name}</div>
                <p style={{ color: "var(--fg-mute)", fontSize: 13, marginTop: 6, marginBottom: 14, minHeight: 40 }}>{t.desc}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--fg-mute)", fontFamily: "var(--font-mono)" }}>
                  <span>by @{t.author}</span>
                  <span style={{ flex: 1 }}></span>
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <Icon name="download" size={11} /> {t.uses.toLocaleString()}
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 14,
                    padding: "8px 10px",
                    background: "var(--bg-2)",
                    border: "1px solid var(--line)",
                    borderRadius: 6,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 12,
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  <span style={{ color: "var(--accent)" }}>npx sayonara new --template {slug(t.name)}</span>
                  <Icon name="copy" size={11} color="var(--fg-mute)" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className="card"
          style={{
            marginTop: 56,
            padding: 32,
            display: "flex",
            alignItems: "center",
            gap: 32,
            background: "linear-gradient(135deg, rgba(52,211,153,0.04), rgba(167,139,250,0.04))",
            borderColor: "rgba(52,211,153,0.3)",
          }}
        >
          <span
            style={{
              width: 56,
              height: 56,
              borderRadius: 12,
              background: "var(--bg-2)",
              border: "1px solid var(--line-2)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--accent)",
            }}
          >
            <Icon name="bolt" size={24} />
          </span>
          <div style={{ flex: 1 }}>
            <h3>Built something cool? Share it.</h3>
            <p style={{ color: "var(--fg-mute)", marginTop: 6, fontSize: 14 }}>
              Publish your starter to the marketplace. Featured templates earn revenue share + recognition.
            </p>
          </div>
          <button className="btn primary">
            Submit template <Icon name="arrowR" size={12} />
          </button>
        </div>
      </Section>
    </div>
  );
}
