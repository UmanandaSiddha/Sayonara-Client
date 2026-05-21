import Section from "@/components/Section";
import Icon from "@/components/Icon";

type ChangeKind = "feat" | "fix" | "break" | "chore";
type Change = { kind: ChangeKind; text: string };
type Entry = {
  date: string;
  version: string;
  tags: string[];
  title: string;
  summary: string;
  changes: Change[];
  hero?: boolean;
};

const ENTRIES: Entry[] = [
  {
    date: "May 19, 2026",
    version: "v0.42.1",
    tags: ["patch", "fix"],
    title: "Patch: cache invalidation edge cases",
    summary:
      "Fixed three race conditions in semantic-cache where cached entries could be returned after a TTL expiry but before the cleaner pass. Also: vector-search now respects `excludeIds` consistently across hybrid mode.",
    changes: [
      { kind: "fix", text: "semantic-cache: TTL race window closed" },
      { kind: "fix", text: "vector-search: excludeIds in hybrid mode" },
      { kind: "fix", text: "workflows: retry budget off-by-one" },
      { kind: "chore", text: "Upgrade pgvector adapter to 0.7.4" },
    ],
  },
  {
    date: "May 12, 2026",
    version: "v0.42",
    tags: ["minor", "feature"],
    title: "Durable workflows go GA",
    summary:
      "Workflows hits 1.0. Sub-workflows, signal-based human-in-the-loop, and a redesigned visual debugger with span-level replay. Plus: rag-pipeline now supports custom rerankers.",
    hero: true,
    changes: [
      { kind: "feat", text: "workflows: sub-workflows, signals, human-in-the-loop" },
      { kind: "feat", text: "workflows: span-level replay in the visualizer" },
      { kind: "feat", text: "rag-pipeline: pluggable rerankers" },
      { kind: "feat", text: "llm-router: cost-aware fallback strategy" },
      { kind: "break", text: "queue.enqueue: opts.priority now 1–10 (was 0–9)" },
    ],
  },
  {
    date: "May 4, 2026",
    version: "v0.41",
    tags: ["minor"],
    title: "Multi-region + edge runtime",
    summary:
      "Sayonara now runs at the edge. The runtime supports Cloudflare Workers, Vercel Edge, and Deno Deploy with the same primitives. Vector search auto-routes to the nearest replica.",
    changes: [
      { kind: "feat", text: "Edge runtime support (Cloudflare, Vercel, Deno)" },
      { kind: "feat", text: "vector-search: multi-region read replicas" },
      { kind: "feat", text: "observability: OTLP/gRPC exporter" },
    ],
  },
  {
    date: "Apr 22, 2026",
    version: "v0.40",
    tags: ["minor", "feature"],
    title: "Semantic cache + LLM router",
    summary:
      "Two new primitives. Cut your LLM bill by 40–80% with embedding-keyed cache lookups, and route prompts dynamically across providers by cost or latency.",
    changes: [
      { kind: "feat", text: "semantic-cache primitive (1.0 stable)" },
      { kind: "feat", text: "llm-router primitive (1.0 stable)" },
      { kind: "feat", text: "agent-runtime: streaming tool calls" },
    ],
  },
  {
    date: "Apr 8, 2026",
    version: "v0.39",
    tags: ["minor"],
    title: "Postgres-only mode + RAG improvements",
    summary:
      "Run the entire Sayonara stack on a single Postgres instance — vector storage, queue, cache, audit log. Great for solo developers and small teams.",
    changes: [
      { kind: "feat", text: "Postgres-only mode: single-DB deployments" },
      { kind: "feat", text: "rag-pipeline: BM25 hybrid scoring" },
      { kind: "fix", text: "auth: SAML response signature validation" },
    ],
  },
];

const KIND_STYLE: Record<ChangeKind, { bg: string; color: string; border: string }> = {
  feat: { bg: "rgba(52,211,153,0.10)", color: "var(--accent)", border: "rgba(52,211,153,0.3)" },
  fix: { bg: "rgba(96,165,250,0.10)", color: "var(--info)", border: "rgba(96,165,250,0.3)" },
  break: { bg: "rgba(248,113,113,0.10)", color: "var(--err)", border: "rgba(248,113,113,0.3)" },
  chore: { bg: "var(--bg-3)", color: "var(--fg-mute)", border: "var(--line)" },
};

export default function ChangelogPage() {
  return (
    <div data-screen-label="Changelog">
      <section style={{ borderBottom: "1px solid var(--line)" }}>
        <Section style={{ padding: "56px 28px 32px" }}>
          <div className="section-label">Changelog &amp; Blog</div>
          <h1 style={{ marginTop: 14, fontSize: 56 }}>What&apos;s shipping.</h1>
          <p style={{ color: "var(--fg-mute)", fontSize: 17, marginTop: 12, maxWidth: 640 }}>
            Releases land roughly weekly. Subscribe via RSS or follow{" "}
            <a className="mono" style={{ color: "var(--accent)" }}>@sayonaralabs</a> for inline previews.
          </p>

          <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
            <button className="btn"><Icon name="external" size={11} /> RSS feed</button>
            <button className="btn"><Icon name="github" size={11} /> Release tags</button>
            <button className="btn"><Icon name="bell" size={11} /> Subscribe to email</button>
          </div>
        </Section>
      </section>

      <Section style={{ padding: "56px 28px 96px", display: "grid", gridTemplateColumns: "1fr 240px", gap: 48, alignItems: "flex-start" }}>
        <div>
          {ENTRIES.map((e, i) => (
            <article key={e.version} style={{ marginBottom: 56, position: "relative", paddingLeft: 32 }}>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 8,
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: e.hero ? "var(--accent)" : "var(--bg-3)",
                  border: "2px solid " + (e.hero ? "var(--accent)" : "var(--line-2)"),
                  boxShadow: e.hero ? "0 0 12px var(--accent-glow)" : "none",
                }}
              ></span>
              {i < ENTRIES.length - 1 && (
                <span style={{ position: "absolute", left: 5, top: 22, bottom: -40, width: 2, background: "var(--line)" }}></span>
              )}

              <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: "var(--fg-mute)", marginBottom: 6 }}>
                <span className="mono">{e.date}</span>
                <span style={{ color: "var(--fg-faint)" }}>·</span>
                <span className="mono" style={{ color: e.hero ? "var(--accent)" : "var(--fg-2)" }}>{e.version}</span>
                {e.tags.map((t) => (
                  <span key={t} className={`tag ${t === "feature" || t === "minor" ? "accent" : ""}`} style={{ fontSize: 9 }}>
                    {t}
                  </span>
                ))}
              </div>

              <h2 style={{ fontSize: e.hero ? 32 : 24, marginBottom: 10 }}>{e.title}</h2>
              <p style={{ color: "var(--fg-2)", fontSize: 15, lineHeight: 1.6, marginBottom: 16, maxWidth: 720 }}>{e.summary}</p>

              {e.hero && (
                <div className="placeholder-img" style={{ height: 280, marginBottom: 18, borderRadius: 10 }}>
                  workflow visualizer screencast.mp4
                </div>
              )}

              <div className="card" style={{ padding: 0, overflow: "hidden" }}>
                {e.changes.map((c, j) => {
                  const k = KIND_STYLE[c.kind];
                  return (
                    <div
                      key={j}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "70px 1fr",
                        padding: "10px 16px",
                        borderTop: j > 0 ? "1px dashed var(--line)" : "none",
                        fontSize: 13,
                        alignItems: "center",
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          fontSize: 10,
                          padding: "2px 6px",
                          borderRadius: 3,
                          width: "fit-content",
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                          background: k.bg,
                          color: k.color,
                          border: "1px solid " + k.border,
                        }}
                      >
                        {c.kind}
                      </span>
                      <span style={{ color: "var(--fg-2)" }}>{c.text}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: "flex", gap: 10, marginTop: 16, fontSize: 12, color: "var(--fg-mute)" }}>
                <a style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
                  <Icon name="github" size={12} /> Compare on GitHub
                </a>
                <span>·</span>
                <a style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
                  <Icon name="download" size={12} /> Upgrade guide
                </a>
                {e.hero && (
                  <>
                    <span>·</span>
                    <a style={{ display: "flex", alignItems: "center", gap: 5, cursor: "pointer" }}>
                      <Icon name="external" size={12} /> Blog post
                    </a>
                  </>
                )}
              </div>
            </article>
          ))}
        </div>

        <aside style={{ position: "sticky", top: 88 }}>
          <div className="card" style={{ padding: 16, marginBottom: 14 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
              Latest release
            </div>
            <div className="mono" style={{ fontSize: 18, color: "var(--accent)" }}>v0.42.1</div>
            <div style={{ color: "var(--fg-mute)", fontSize: 12, marginTop: 4 }}>3 hours ago</div>
            <button className="btn sm" style={{ width: "100%", marginTop: 12, justifyContent: "center" }}>
              <Icon name="download" size={11} /> Upgrade
            </button>
          </div>

          <div
            className="mono"
            style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10, padding: "0 4px" }}
          >
            All releases
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {ENTRIES.map((e) => (
              <div
                key={e.version}
                className="cmdk-item"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "8px 8px",
                  borderRadius: 4,
                  fontSize: 12.5,
                  color: "var(--fg-mute)",
                  cursor: "pointer",
                }}
              >
                <span className="mono" style={{ color: "var(--fg-2)" }}>{e.version}</span>
                <span className="mono" style={{ fontSize: 11 }}>{e.date.split(", ")[0]}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 14, marginTop: 18 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
              From the blog
            </div>
            {["Why we built Sayonara", "RAG isn't a vector store", "Designing durable workflows"].map((t) => (
              <div
                key={t}
                style={{ padding: "6px 0", borderBottom: "1px dashed var(--line)", fontSize: 12.5, cursor: "pointer", color: "var(--fg-2)" }}
              >
                {t}
              </div>
            ))}
          </div>
        </aside>
      </Section>
    </div>
  );
}
