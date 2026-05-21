"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import CodeBlock from "@/components/CodeBlock";

type SidebarItem = { id: string; label: string; badge?: "popular" | "new" };
type SidebarGroup = { title: string; items: SidebarItem[] };

const sidebar: SidebarGroup[] = [
  {
    title: "Getting Started",
    items: [
      { id: "getting-started/intro", label: "Introduction" },
      { id: "getting-started/quickstart", label: "Quickstart" },
      { id: "getting-started/install", label: "Installation" },
      { id: "getting-started/concepts", label: "Core concepts" },
      { id: "getting-started/cli", label: "CLI reference" },
    ],
  },
  {
    title: "Primitives",
    items: [
      { id: "primitives/rag", label: "rag-pipeline", badge: "popular" },
      { id: "primitives/vector", label: "vector-search" },
      { id: "primitives/workflows", label: "workflows", badge: "new" },
      { id: "primitives/queue", label: "queue" },
      { id: "primitives/auth", label: "auth" },
      { id: "primitives/cache", label: "semantic-cache" },
      { id: "primitives/events", label: "events" },
    ],
  },
  {
    title: "Guides",
    items: [
      { id: "guides/building-rag", label: "Building a RAG app" },
      { id: "guides/streaming", label: "Streaming responses" },
      { id: "guides/multi-tenant", label: "Multi-tenant patterns" },
      { id: "guides/observability", label: "Observability setup" },
      { id: "guides/deploy", label: "Deployment" },
    ],
  },
  {
    title: "Reference",
    items: [
      { id: "ref/api", label: "REST API" },
      { id: "ref/sdk", label: "SDK reference" },
      { id: "ref/webhooks", label: "Webhooks" },
      { id: "ref/errors", label: "Error codes" },
    ],
  },
];

export default function DocsPage() {
  const [section, setSection] = useState("getting-started/quickstart");
  const [aiOpen, setAiOpen] = useState(false);
  const [version, setVersion] = useState("v0.42");

  const openCmdk = () => {
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("open-cmdk"));
  };

  return (
    <div
      data-screen-label="Docs"
      style={{ display: "grid", gridTemplateColumns: "260px 1fr", minHeight: "calc(100vh - 60px)" }}
    >
      <aside
        style={{
          borderRight: "1px solid var(--line)",
          padding: "24px 0",
          overflowY: "auto",
          height: "calc(100vh - 60px)",
          position: "sticky",
          top: 60,
          background: "var(--bg-0)",
        }}
      >
        <div style={{ padding: "0 18px 16px" }}>
          <div
            onClick={openCmdk}
            role="button"
            tabIndex={0}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "7px 10px",
              border: "1px solid var(--line)",
              background: "var(--bg-1)",
              borderRadius: 6,
              color: "var(--fg-mute)",
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            <Icon name="search" size={12} />
            <span>Search docs…</span>
            <span style={{ flex: 1 }}></span>
            <span className="kbd">⌘K</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10 }}>
            <select
              value={version}
              onChange={(e) => setVersion(e.target.value)}
              style={{
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                color: "var(--fg)",
                padding: "4px 8px",
                borderRadius: 5,
                fontSize: 11,
                fontFamily: "var(--font-mono)",
                flex: 1,
              }}
            >
              <option>v0.42 (latest)</option>
              <option>v0.41</option>
              <option>v0.40</option>
              <option>v0.39</option>
            </select>
            <button className="btn ghost sm" style={{ padding: "4px 8px" }}>
              <Icon name="external" size={11} />
            </button>
          </div>
        </div>

        <div style={{ height: 1, background: "var(--line)" }}></div>

        <nav style={{ padding: "16px 8px" }}>
          {sidebar.map((group) => (
            <div key={group.title} style={{ marginBottom: 18 }}>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--fg-faint)",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  padding: "4px 10px",
                  marginBottom: 4,
                }}
              >
                {group.title}
              </div>
              {group.items.map((it) => (
                <a
                  key={it.id}
                  onClick={() => setSection(it.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "4px 10px",
                    borderRadius: 5,
                    fontSize: 13,
                    color: section === it.id ? "var(--fg)" : "var(--fg-mute)",
                    background: section === it.id ? "var(--bg-2)" : "transparent",
                    borderLeft: "2px solid " + (section === it.id ? "var(--accent)" : "transparent"),
                    paddingLeft: 14,
                    marginLeft: -2,
                    cursor: "pointer",
                  }}
                >
                  <span style={{ flex: 1 }}>{it.label}</span>
                  {it.badge && (
                    <span className={`tag ${it.badge === "new" ? "accent" : ""}`} style={{ fontSize: 9, padding: "0 5px" }}>
                      {it.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </aside>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 240px",
          gap: 48,
          padding: "40px 48px",
          maxWidth: 1280,
          margin: "0 auto",
          alignItems: "flex-start",
          width: "100%",
        }}
      >
        <article>
          <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fg-mute)", fontSize: 12, marginBottom: 14 }}>
            <span>Getting Started</span>
            <Icon name="chevronR" size={11} />
            <span style={{ color: "var(--fg)" }}>Quickstart</span>
          </div>
          <h1 style={{ fontSize: 44, marginBottom: 16, letterSpacing: "-0.035em" }}>Quickstart</h1>
          <p style={{ fontSize: 17, color: "var(--fg-2)", lineHeight: 1.6, marginBottom: 32 }}>
            Get Sayonara running locally in under 5 minutes. We&apos;ll initialize a project, add the rag-pipeline primitive,
            index some docs, and serve a working API endpoint.
          </p>

          <div
            className="card"
            style={{
              padding: 16,
              marginBottom: 32,
              display: "flex",
              gap: 12,
              alignItems: "flex-start",
              borderLeft: "2px solid var(--accent)",
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
            }}
          >
            <Icon name="bolt" size={16} color="var(--accent)" />
            <div>
              <div style={{ fontWeight: 500, marginBottom: 4 }}>Prerequisites</div>
              <div style={{ color: "var(--fg-mute)", fontSize: 13 }}>
                Node 20+ or Python 3.10+. A Postgres database (we&apos;ll provision one for you if you don&apos;t have one).
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: 26, marginTop: 40, marginBottom: 12 }}>1. Initialize a workspace</h2>
          <p style={{ color: "var(--fg-2)", marginBottom: 16, fontSize: 15 }}>
            Run the init command in an empty directory. Sayonara will scaffold a project tree and write a starter config.
          </p>
          <CodeBlock
            langs={{
              bash: `# create + cd
mkdir my-rag-app && cd my-rag-app

# initialize workspace
npx sayonara init`,
            }}
          />

          <h2 style={{ fontSize: 26, marginTop: 40, marginBottom: 12 }}>2. Add the primitive</h2>
          <p style={{ color: "var(--fg-2)", marginBottom: 16, fontSize: 15 }}>
            Pick any primitive from the library. Each{" "}
            <code className="mono" style={{ background: "var(--bg-2)", padding: "1px 6px", borderRadius: 3, fontSize: 13 }}>
              sayonara add
            </code>{" "}
            writes typed source files into your project — you own the code.
          </p>
          <CodeBlock
            langs={{
              bash: `npx sayonara add rag-pipeline`,
              pnpm: `pnpm sayonara add rag-pipeline`,
              pip: `pip install sayonara-rag`,
            }}
          />

          <h2 style={{ fontSize: 26, marginTop: 40, marginBottom: 12 }}>3. Index your documents</h2>
          <p style={{ color: "var(--fg-2)", marginBottom: 16, fontSize: 15 }}>
            Drop your docs into{" "}
            <code className="mono" style={{ background: "var(--bg-2)", padding: "1px 6px", borderRadius: 3, fontSize: 13 }}>
              ./docs
            </code>{" "}
            — PDF, Markdown, plaintext, HTML, all supported.
          </p>
          <CodeBlock
            langs={{
              TypeScript: `import { pipeline } from "./sayonara/rag";

await pipeline.index("./docs", {
  recursive: true,
  chunk: { size: 800, overlap: 120 },
});`,
              Python: `from sayonara.rag import pipeline

await pipeline.index(
    "./docs",
    recursive=True,
    chunk={"size": 800, "overlap": 120},
)`,
            }}
          />

          <h2 style={{ fontSize: 26, marginTop: 40, marginBottom: 12 }}>4. Query it</h2>
          <p style={{ color: "var(--fg-2)", marginBottom: 16, fontSize: 15 }}>
            Sayonara generated an HTTP endpoint at{" "}
            <code className="mono" style={{ background: "var(--bg-2)", padding: "1px 6px", borderRadius: 3, fontSize: 13 }}>
              /api/ask
            </code>{" "}
            when you ran add.
          </p>
          <CodeBlock
            langs={{
              curl: `curl localhost:3000/api/ask \\
  -H "content-type: application/json" \\
  -d '{"q":"How do I configure auth?"}'`,
              TypeScript: `const r = await fetch("/api/ask", {
  method: "POST",
  body: JSON.stringify({ q: "How do I configure auth?" }),
});
const { answer, sources } = await r.json();`,
            }}
          />

          <div
            className="card"
            style={{
              padding: 16,
              marginTop: 24,
              background: "var(--bg-1)",
              borderLeft: "2px solid var(--info)",
              borderTopLeftRadius: 0,
              borderBottomLeftRadius: 0,
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <Icon name="ai" size={16} color="var(--info)" />
              <div>
                <div style={{ fontWeight: 500, marginBottom: 4 }}>Stuck? Ask Sayonara AI.</div>
                <div style={{ color: "var(--fg-mute)", fontSize: 13 }}>
                  The chat assistant in the bottom-right has read every doc, source file, and example.{" "}
                  <span
                    onClick={() => setAiOpen(true)}
                    style={{ color: "var(--accent)", cursor: "pointer", textDecoration: "underline" }}
                  >
                    Open it now →
                  </span>
                </div>
              </div>
            </div>
          </div>

          <h2 style={{ fontSize: 26, marginTop: 40, marginBottom: 12 }}>Next steps</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              { title: "Add authentication", desc: "OAuth, magic links, OIDC", icon: "lock" as const },
              { title: "Deploy to production", desc: "Vercel, Cloudflare, self-host", icon: "cloud" as const },
              { title: "Build a workflow", desc: "Durable execution + retries", icon: "workflow" as const },
              { title: "Observability setup", desc: "Wire up traces + logs", icon: "eye" as const },
            ].map((s) => (
              <div key={s.title} className="card hover" style={{ padding: 16, display: "flex", gap: 12, alignItems: "center", cursor: "pointer" }}>
                <span
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 7,
                    background: "var(--bg-3)",
                    color: "var(--accent)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon name={s.icon} size={14} />
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{s.title}</div>
                  <div style={{ color: "var(--fg-mute)", fontSize: 12 }}>{s.desc}</div>
                </div>
                <Icon name="arrowR" size={12} color="var(--fg-mute)" />
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 56, paddingTop: 24, borderTop: "1px solid var(--line)" }}>
            <div className="card hover" style={{ padding: 14, flex: 1, cursor: "pointer" }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", display: "flex", alignItems: "center", gap: 6 }}>
                <Icon name="arrowR" size={10} color="currentColor" /> previous
              </div>
              <div style={{ fontSize: 14, marginTop: 4, fontWeight: 500 }}>Introduction</div>
            </div>
            <div className="card hover" style={{ padding: 14, flex: 1, cursor: "pointer", textAlign: "right" }}>
              <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", display: "flex", alignItems: "center", gap: 6, justifyContent: "flex-end" }}>
                next <Icon name="arrowR" size={10} color="currentColor" />
              </div>
              <div style={{ fontSize: 14, marginTop: 4, fontWeight: 500 }}>Installation</div>
            </div>
          </div>
        </article>

        <aside style={{ position: "sticky", top: 88 }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
            On this page
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12.5 }}>
            {["Prerequisites","1. Initialize a workspace","2. Add the primitive","3. Index your documents","4. Query it","Next steps"].map((t, i) => (
              <a
                key={t}
                style={{
                  padding: "3px 0 3px 10px",
                  color: i === 1 ? "var(--accent)" : "var(--fg-mute)",
                  borderLeft: "2px solid " + (i === 1 ? "var(--accent)" : "var(--line)"),
                  cursor: "pointer",
                }}
              >
                {t}
              </a>
            ))}
          </div>

          <div className="card" style={{ padding: 12, marginTop: 24, fontSize: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fg-mute)", marginBottom: 6 }}>
              <Icon name="github" size={12} /> Edit on GitHub
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fg-mute)" }}>
              <Icon name="external" size={12} /> Report issue
            </div>
          </div>

          <div className="card" style={{ padding: 14, marginTop: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
              Was this helpful?
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn sm" style={{ flex: 1, justifyContent: "center" }}>👍</button>
              <button className="btn sm" style={{ flex: 1, justifyContent: "center" }}>👎</button>
            </div>
          </div>
        </aside>
      </div>

      <AIAssistant open={aiOpen} setOpen={setAiOpen} />
    </div>
  );
}

type Message = {
  role: "user" | "ai";
  text: string;
  code?: string;
  sources?: string[];
};

function AIAssistant({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [msgs, setMsgs] = useState<Message[]>([
    { role: "ai", text: "Hi! I'm Sayonara's AI docs assistant. I've read every doc, source file, and example. Ask me anything." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);

  const send = (text?: string) => {
    const q = text || input;
    if (!q.trim()) return;
    setMsgs((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setThinking(true);
    setTimeout(() => {
      setThinking(false);
      setMsgs((m) => [
        ...m,
        {
          role: "ai",
          text: "You can wire auth into your rag-pipeline by passing a `tenantId` resolver in the pipeline options. The retrieval step will scope its query to that tenant's vector namespace.",
          code: `const pipeline = rag({
  store,
  llm: "anthropic/claude-haiku-4.5",
  tenant: (req) => req.auth.user.orgId,
});`,
          sources: ["primitives/rag", "guides/multi-tenant", "primitives/auth"],
        },
      ]);
    }, 1100);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        style={{
          position: "fixed",
          bottom: 28,
          right: 28,
          zIndex: 50,
          width: 52,
          height: 52,
          borderRadius: "50%",
          background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
          border: "none",
          boxShadow: "0 8px 28px var(--accent-glow-strong)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#042a1d",
        }}
      >
        <Icon name="ai" size={20} strokeWidth={2} />
      </button>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 50,
        width: 420,
        height: 560,
        background: "var(--bg-1)",
        border: "1px solid var(--line-2)",
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ padding: "12px 14px", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 10 }}>
        <span
          style={{
            width: 24,
            height: 24,
            borderRadius: 6,
            background: "linear-gradient(135deg, var(--accent), var(--violet))",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="ai" size={12} color="#000" strokeWidth={2.4} />
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Sayonara AI</div>
          <div style={{ fontSize: 11, color: "var(--fg-mute)", display: "flex", alignItems: "center", gap: 5 }}>
            <span className="live-dot" style={{ width: 5, height: 5 }}></span> Connected · trained on v0.42
          </div>
        </div>
        <button onClick={() => setOpen(false)} className="btn ghost sm" style={{ padding: "3px 6px" }}>
          <Icon name="close" size={12} />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: 14, display: "flex", flexDirection: "column", gap: 12 }}>
        {msgs.map((m, i) => (
          <div key={i} className="fade-in">
            {m.role === "user" ? (
              <div
                style={{
                  alignSelf: "flex-end",
                  maxWidth: "85%",
                  marginLeft: "auto",
                  padding: "8px 12px",
                  background: "var(--bg-3)",
                  border: "1px solid var(--line-2)",
                  borderRadius: 10,
                  fontSize: 13,
                }}
              >
                {m.text}
              </div>
            ) : (
              <div style={{ maxWidth: "92%" }}>
                <div style={{ fontSize: 13.5, lineHeight: 1.55, color: "var(--fg-2)" }}>{m.text}</div>
                {m.code && (
                  <div
                    className="mono"
                    style={{
                      marginTop: 10,
                      padding: "10px 12px",
                      background: "var(--bg-2)",
                      border: "1px solid var(--line)",
                      borderRadius: 6,
                      fontSize: 11.5,
                      whiteSpace: "pre",
                      overflowX: "auto",
                      color: "var(--fg-2)",
                    }}
                  >
                    {m.code}
                  </div>
                )}
                {m.sources && (
                  <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {m.sources.map((s) => (
                      <span key={s} className="tag" style={{ fontSize: 10 }}>
                        <Icon name="book" size={9} /> {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
        {thinking && (
          <div style={{ display: "flex", gap: 5, color: "var(--fg-mute)", fontSize: 12, fontFamily: "var(--font-mono)" }}>
            <span style={{ animation: "pulse-glow 1s infinite" }}>●</span>
            <span style={{ animation: "pulse-glow 1s infinite 0.2s" }}>●</span>
            <span style={{ animation: "pulse-glow 1s infinite 0.4s" }}>●</span>
            <span style={{ marginLeft: 8 }}>retrieving 4 doc chunks…</span>
          </div>
        )}
      </div>

      <div style={{ padding: 10, borderTop: "1px solid var(--line)" }}>
        <div style={{ display: "flex", gap: 6, marginBottom: 8, overflow: "auto" }}>
          {["how do I add auth?","explain workflows","deploy to Vercel"].map((s) => (
            <button key={s} className="btn sm" onClick={() => send(s)} style={{ whiteSpace: "nowrap" }}>
              {s}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, alignItems: "center", background: "var(--bg-2)", border: "1px solid var(--line)", borderRadius: 8, padding: "6px 10px" }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask anything about Sayonara…"
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--fg)", fontSize: 13 }}
          />
          <button onClick={() => send()} className="btn primary sm" style={{ padding: "3px 8px" }}>
            <Icon name="arrowR" size={11} />
          </button>
        </div>
      </div>
    </div>
  );
}
