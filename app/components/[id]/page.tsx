"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Section from "@/components/Section";
import Icon from "@/components/Icon";
import CodeBlock from "@/components/CodeBlock";
import Sparkline from "@/components/Sparkline";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import { COMPONENTS, type ComponentEntry } from "@/lib/components-data";

type Tab = "overview" | "api" | "playground" | "benchmarks" | "dependencies" | "examples" | "observability";

export default function ComponentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const entry = COMPONENTS.find((c) => c.name === id);
  if (!entry) notFound();

  const [tab, setTab] = useState<Tab>("overview");
  const [installer, setInstaller] = useState<"npx" | "pnpm" | "yarn" | "pip">("npx");

  return (
    <div data-screen-label="Component Detail">
      <Section style={{ padding: "32px 28px 0", display: "flex", alignItems: "center", gap: 8, color: "var(--fg-mute)", fontSize: 13 }}>
        <Link href="/components" style={{ cursor: "pointer" }}>Components</Link>
        <Icon name="chevronR" size={12} />
        <span className="tag" style={{ fontSize: 10 }}>{entry.cat}</span>
        <Icon name="chevronR" size={12} />
        <span style={{ color: "var(--fg)" }} className="mono">{entry.name}</span>
      </Section>

      <Section style={{ padding: "24px 28px 32px", display: "grid", gridTemplateColumns: "1fr 380px", gap: 48, alignItems: "flex-start" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <span
              style={{
                width: 56,
                height: 56,
                borderRadius: 12,
                background: "linear-gradient(135deg, rgba(52,211,153,0.15), rgba(167,139,250,0.10))",
                border: "1px solid rgba(52,211,153,0.4)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--accent)",
                boxShadow: "0 0 20px rgba(52,211,153,0.15)",
              }}
            >
              <Icon name="spark" size={26} />
            </span>
            <div>
              <h1 className="mono" style={{ fontSize: 36, letterSpacing: "-0.03em", fontWeight: 500 }}>{entry.name}</h1>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 6, fontSize: 13, color: "var(--fg-mute)" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span
                    className="dot"
                    style={{
                      background:
                        entry.status === "stable" ? "var(--accent)" : entry.status === "beta" ? "var(--warn)" : "var(--err)",
                    }}
                  ></span>
                  <span className="mono">{entry.status}</span>
                </span>
                <span>·</span>
                <span className="mono">v{entry.version}</span>
                <span>·</span>
                <span>Apache 2.0</span>
                <span>·</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                  <Icon name="star" size={12} /> {entry.popularity.toLocaleString()}
                </span>
                <span>·</span>
                <span>updated {entry.updated}</span>
              </div>
            </div>
          </div>

          <p style={{ marginTop: 24, fontSize: 17, color: "var(--fg-2)", maxWidth: 720, lineHeight: 1.55 }}>
            {entry.desc}. Embed your docs, retrieve relevant chunks, rerank for quality, generate with citations, cache aggressively. Production-ready out of the box.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 18 }}>
            {entry.tags.map((t) => (
              <span key={t} className="tag" style={{ fontSize: 11 }}>#{t}</span>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 16, position: "sticky", top: 80 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Install</div>
          <div style={{ display: "flex", gap: 2, marginTop: 10, padding: 3, background: "var(--bg-2)", borderRadius: 6 }}>
            {(["npx","pnpm","yarn","pip"] as const).map((p) => (
              <button
                key={p}
                onClick={() => setInstaller(p)}
                className="mono"
                style={{
                  flex: 1,
                  padding: "5px 8px",
                  borderRadius: 4,
                  border: "none",
                  background: installer === p ? "var(--bg-3)" : "transparent",
                  color: installer === p ? "var(--fg)" : "var(--fg-mute)",
                  fontSize: 11.5,
                }}
              >
                {p}
              </button>
            ))}
          </div>
          <div
            className="mono"
            style={{
              marginTop: 10,
              padding: "10px 12px",
              background: "var(--bg-2)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              fontSize: 12.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>
              <span style={{ color: "var(--fg-faint)" }}>$ </span>
              {installer === "pip" ? (
                <span>
                  <span style={{ color: "var(--accent)" }}>pip</span> install sayonara-{entry.name}
                </span>
              ) : (
                <span>
                  <span style={{ color: "var(--accent)" }}>{installer}</span> sayonara add {entry.name}
                </span>
              )}
            </span>
            <button className="btn ghost sm" style={{ padding: "2px 8px" }}><Icon name="copy" size={11} /></button>
          </div>
          <button
            className="btn primary"
            style={{ width: "100%", justifyContent: "center", marginTop: 12 }}
            onClick={() => setTab("playground")}
          >
            <Icon name="play" size={11} /> Open in playground
          </button>
          <button className="btn" style={{ width: "100%", justifyContent: "center", marginTop: 8 }}>
            <Icon name="github" size={12} /> View source
          </button>

          <div style={{ marginTop: 18, paddingTop: 14, borderTop: "1px dashed var(--line)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              ["bundle", "8.4kb"],
              ["deps", "3"],
              ["p50", "184ms"],
              ["p99", "412ms"],
            ].map(([l, v]) => (
              <div key={l}>
                <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", textTransform: "uppercase" }}>{l}</div>
                <div className="mono" style={{ fontSize: 15, color: "var(--fg)", marginTop: 2 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <div style={{ borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)", background: "var(--bg-1)" }}>
        <Section style={{ padding: 0 }}>
          <div style={{ display: "flex", gap: 0 }}>
            {(["overview","api","playground","benchmarks","dependencies","examples","observability"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  padding: "14px 18px",
                  border: "none",
                  background: "transparent",
                  color: tab === t ? "var(--fg)" : "var(--fg-mute)",
                  borderBottom: "2px solid " + (tab === t ? "var(--accent)" : "transparent"),
                  fontSize: 13,
                  fontFamily: "var(--font-mono)",
                  textTransform: "lowercase",
                  marginBottom: -1,
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </Section>
      </div>

      <Section style={{ padding: "48px 28px 96px" }}>
        {tab === "overview" && <OverviewTab entry={entry} />}
        {tab === "api" && <APITab />}
        {tab === "playground" && <PlaygroundTab />}
        {tab === "benchmarks" && <BenchmarksTab />}
        {tab === "dependencies" && <DependenciesTab />}
        {tab === "examples" && <ExamplesTab />}
        {tab === "observability" && <ObservabilityTab />}
      </Section>
    </div>
  );
}

function OverviewTab({ entry }: { entry: ComponentEntry }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 48, alignItems: "flex-start" }}>
      <div>
        <h3 style={{ marginBottom: 14 }}>Overview</h3>
        <p style={{ color: "var(--fg-2)", fontSize: 15, lineHeight: 1.65 }}>
          The{" "}
          <code className="mono" style={{ background: "var(--bg-2)", padding: "1px 6px", borderRadius: 3, fontSize: 13 }}>
            {entry.name}
          </code>{" "}
          primitive composes embedding, retrieval, reranking, and generation into a single typed interface. Pass it a vector store and an LLM
          and you get production-ready RAG with citation tracking, streaming, and observability wired in.
        </p>

        <div style={{ marginTop: 28 }}>
          <h4 style={{ fontSize: 13, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-mono)", marginBottom: 12 }}>
            Architecture
          </h4>
          <div className="card" style={{ padding: 16, position: "relative" }}>
            <span className="crosshair-corner tl"></span><span className="crosshair-corner tr"></span>
            <span className="crosshair-corner bl"></span><span className="crosshair-corner br"></span>
            <ArchitectureDiagram />
          </div>
        </div>

        <div style={{ marginTop: 36 }}>
          <h4 style={{ fontSize: 13, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-mono)", marginBottom: 12 }}>
            Quickstart
          </h4>
          <CodeBlock
            langs={{
              TypeScript: `import { rag, vectorStore } from "@sayonara/core";

const store = vectorStore({ provider: "pgvector" });

const pipeline = rag({
  store,
  llm: "anthropic/claude-haiku-4.5",
  rerank: "cohere/rerank-3",
  topK: 8,
  stream: true,
});

const result = await pipeline.query("How do refunds work?");
console.log(result.text, result.citations);`,
              Python: `from sayonara import rag, vector_store

store = vector_store(provider="pgvector")

pipeline = rag(
    store=store,
    llm="anthropic/claude-haiku-4.5",
    rerank="cohere/rerank-3",
    top_k=8,
    stream=True,
)

result = await pipeline.query("How do refunds work?")
print(result.text, result.citations)`,
              CLI: `# Generate boilerplate
npx sayonara add rag-pipeline --with pgvector,anthropic

# Index your docs
npx sayonara rag index ./docs --recursive

# Query
npx sayonara rag query "How do refunds work?"`,
            }}
            showLineNumbers
          />
        </div>

        <div style={{ marginTop: 36 }}>
          <h4 style={{ fontSize: 13, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-mono)", marginBottom: 12 }}>
            Configuration
          </h4>
          <ConfigTable />
        </div>

        <div style={{ marginTop: 36 }}>
          <h4 style={{ fontSize: 13, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: "var(--font-mono)", marginBottom: 12 }}>
            Environment setup
          </h4>
          <CodeBlock
            langs={{
              ".env": `# Required
ANTHROPIC_API_KEY=sk-ant-...
DATABASE_URL=postgresql://localhost/myapp

# Optional
COHERE_API_KEY=...          # for reranking
REDIS_URL=redis://localhost # for caching
OTEL_EXPORTER_OTLP_ENDPOINT=http://localhost:4318`,
            }}
          />
        </div>
      </div>

      <aside style={{ position: "sticky", top: 80 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
          On this page
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 13 }}>
          {["Overview","Architecture","Quickstart","Configuration","Environment setup","Streaming","Citations"].map((t, i) => (
            <a
              key={t}
              style={{
                padding: "3px 0",
                color: i === 0 ? "var(--accent)" : "var(--fg-mute)",
                borderLeft: "2px solid " + (i === 0 ? "var(--accent)" : "transparent"),
                paddingLeft: 10,
                cursor: "pointer",
              }}
            >
              {t}
            </a>
          ))}
        </div>

        <div style={{ height: 1, background: "var(--line)", margin: "20px 0" }}></div>

        <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
          Related
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {["vector-search","semantic-cache","embeddings","llm-router"].map((r) => (
            <Link
              key={r}
              href={`/components/${r}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 8px",
                borderRadius: 5,
                fontSize: 13,
                color: "var(--fg-2)",
                cursor: "pointer",
                border: "1px solid var(--line)",
                background: "var(--bg-1)",
              }}
            >
              <span className="mono" style={{ fontSize: 12 }}>{r}</span>
              <Icon name="arrowR" size={11} color="var(--fg-mute)" />
            </Link>
          ))}
        </div>
      </aside>
    </div>
  );
}

function ConfigTable() {
  const rows = [
    { name: "store", type: "VectorStore", required: true, def: "—", desc: "Vector store instance" },
    { name: "llm", type: "string", required: true, def: "—", desc: "Provider/model identifier" },
    { name: "rerank", type: "string", required: false, def: "null", desc: "Reranker model, e.g. 'cohere/rerank-3'" },
    { name: "topK", type: "number", required: false, def: "5", desc: "Documents retrieved before rerank" },
    { name: "stream", type: "boolean", required: false, def: "false", desc: "Stream generation as SSE" },
    { name: "cache", type: "Cache", required: false, def: "null", desc: "Optional semantic cache" },
    { name: "guardrails", type: "Guard[]", required: false, def: "[]", desc: "Pre/post generation guards" },
  ];
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "180px 140px 90px 100px 1fr",
          gap: 16,
          padding: "10px 18px",
          background: "var(--bg-2)",
          borderBottom: "1px solid var(--line)",
          fontSize: 11,
          color: "var(--fg-mute)",
          fontFamily: "var(--font-mono)",
          textTransform: "uppercase",
          letterSpacing: "0.06em",
        }}
      >
        <span>Option</span><span>Type</span><span>Required</span><span>Default</span><span>Description</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.name}
          style={{
            display: "grid",
            gridTemplateColumns: "180px 140px 90px 100px 1fr",
            gap: 16,
            padding: "12px 18px",
            borderBottom: i < rows.length - 1 ? "1px solid var(--line)" : "none",
            fontSize: 13,
            alignItems: "center",
          }}
        >
          <span className="mono" style={{ color: "var(--accent)" }}>{r.name}</span>
          <span className="mono" style={{ fontSize: 12, color: "var(--info)" }}>{r.type}</span>
          <span>
            {r.required ? (
              <span className="tag accent" style={{ fontSize: 10 }}>required</span>
            ) : (
              <span className="mono" style={{ color: "var(--fg-faint)", fontSize: 11 }}>optional</span>
            )}
          </span>
          <span className="mono" style={{ fontSize: 12, color: "var(--fg-mute)" }}>{r.def}</span>
          <span style={{ color: "var(--fg-2)" }}>{r.desc}</span>
        </div>
      ))}
    </div>
  );
}

function APITab() {
  return (
    <div>
      <h3 style={{ marginBottom: 18 }}>API Reference</h3>
      <p style={{ color: "var(--fg-mute)", fontSize: 14, maxWidth: 680, marginBottom: 28 }}>
        Auto-generated from TypeScript and Python sources. Hover any type for inline docs in your editor.
      </p>

      {[
        { sig: "rag(opts: RagOptions): RagPipeline", desc: "Construct a RAG pipeline from a vector store and LLM.", method: "function" },
        { sig: "pipeline.query(text: string, opts?: QueryOpts): Promise<RagResult>", desc: "Run a query through the pipeline. Returns answer + cited sources.", method: "method" },
        { sig: "pipeline.stream(text: string, opts?: QueryOpts): AsyncIterable<RagChunk>", desc: "Stream tokens as they're generated. Each chunk includes partial citations.", method: "method" },
        { sig: "pipeline.index(docs: Doc[], opts?: IndexOpts): Promise<IndexStats>", desc: "Embed and index documents. Idempotent — re-runs are batched.", method: "method" },
      ].map((m, i) => (
        <div key={i} className="card" style={{ padding: 18, marginBottom: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
            <span className="tag violet" style={{ fontSize: 10 }}>{m.method}</span>
            <span className="mono" style={{ color: "var(--accent)", fontSize: 14 }}>{m.sig.split("(")[0]}</span>
          </div>
          <div
            className="mono"
            style={{
              fontSize: 13,
              color: "var(--fg-2)",
              background: "var(--bg-2)",
              padding: "8px 12px",
              borderRadius: 6,
              border: "1px solid var(--line)",
            }}
          >
            {m.sig}
          </div>
          <p style={{ color: "var(--fg-mute)", fontSize: 13.5, marginTop: 12, marginBottom: 0 }}>{m.desc}</p>
        </div>
      ))}
    </div>
  );
}

type PlaygroundResult = {
  answer: string;
  latency: number;
  tokens: number;
  cost: number;
  citations: { title: string; chunk: string; score: number }[];
};

function PlaygroundTab() {
  const [q, setQ] = useState("How do refunds work in the EU?");
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<PlaygroundResult | null>(null);

  const run = () => {
    setRunning(true);
    setResult(null);
    setTimeout(() => {
      setRunning(false);
      setResult({
        answer:
          "Refunds in the EU are governed by Directive 2011/83/EU. Customers have 14 days from receipt to withdraw without justification, and merchants must refund within 14 days of notification using the original payment method.",
        latency: 412,
        tokens: 184,
        cost: 0.0009,
        citations: [
          { title: "Refund Policy v3.2", chunk: "EU customers have 14 days from receipt to request a refund without reason...", score: 0.94 },
          { title: "Compliance — EU Consumer Rights", chunk: "Per Directive 2011/83/EU, withdrawal period is 14 days...", score: 0.91 },
          { title: "Operations Handbook", chunk: "Refunds must be processed within 14 days of customer notification...", score: 0.78 },
        ],
      });
    }, 1400);
  };

  return (
    <div>
      <h3 style={{ marginBottom: 8 }}>Playground</h3>
      <p style={{ color: "var(--fg-mute)", fontSize: 14, marginBottom: 28 }}>Test the pipeline with your own queries. Indexed against a 24k-doc sample corpus.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div className="card" style={{ padding: 20 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>Query</div>
          <textarea
            value={q}
            onChange={(e) => setQ(e.target.value)}
            style={{
              width: "100%",
              minHeight: 100,
              padding: 12,
              background: "var(--bg-2)",
              border: "1px solid var(--line)",
              borderRadius: 8,
              color: "var(--fg)",
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              outline: "none",
              resize: "vertical",
            }}
          />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
            <ConfigField label="model" value="claude-haiku-4.5" />
            <ConfigField label="topK" value="8" />
            <ConfigField label="rerank" value="cohere/rerank-3" />
            <ConfigField label="stream" value="true" />
          </div>

          <button
            onClick={run}
            disabled={running}
            className="btn primary"
            style={{ width: "100%", justifyContent: "center", marginTop: 16 }}
          >
            {running ? (
              <>
                <Icon name="refresh" size={12} /> Running…
              </>
            ) : (
              <>
                <Icon name="play" size={11} /> Run query
              </>
            )}
          </button>
        </div>

        <div className="card" style={{ padding: 20, minHeight: 320 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Result</div>
            {result && (
              <div style={{ display: "flex", gap: 12, fontSize: 11, color: "var(--fg-mute)", fontFamily: "var(--font-mono)" }}>
                <span>{result.latency}ms</span>
                <span>{result.tokens} tok</span>
                <span>${result.cost.toFixed(4)}</span>
              </div>
            )}
          </div>

          {!result && !running && (
            <div style={{ color: "var(--fg-faint)", fontSize: 13, fontFamily: "var(--font-mono)", padding: "40px 0", textAlign: "center" }}>
              ↑ Run a query to see results
            </div>
          )}
          {running && (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["embedding query…","retrieving top 8…","reranking with cohere…","generating response…"].map((s, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--fg-mute)", fontSize: 12, fontFamily: "var(--font-mono)" }}>
                  <span className="live-dot"></span>
                  <span>{s}</span>
                </div>
              ))}
            </div>
          )}
          {result && (
            <div className="fade-in">
              <p style={{ fontSize: 14, lineHeight: 1.6, color: "var(--fg)" }}>{result.answer}</p>
              <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 18, marginBottom: 8 }}>
                Citations
              </div>
              {result.citations.map((c, i) => (
                <div
                  key={i}
                  style={{
                    padding: "8px 10px",
                    border: "1px solid var(--line)",
                    borderRadius: 6,
                    marginBottom: 6,
                    fontSize: 12,
                    background: "var(--bg-2)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ fontWeight: 500 }}>[{i + 1}] {c.title}</span>
                    <span className="mono" style={{ color: "var(--accent)" }}>{c.score.toFixed(2)}</span>
                  </div>
                  <div style={{ color: "var(--fg-mute)", fontSize: 12, marginTop: 4 }}>{c.chunk}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ConfigField({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ padding: "6px 10px", border: "1px solid var(--line)", borderRadius: 6, background: "var(--bg-2)" }}>
      <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", textTransform: "uppercase" }}>{label}</div>
      <div className="mono" style={{ fontSize: 12, color: "var(--fg)", marginTop: 1 }}>{value}</div>
    </div>
  );
}

function BenchmarksTab() {
  const rows = [
    { name: "sayonara rag-pipeline", p50: 184, p99: 412, qps: 1240, cost: 0.0009, ours: true },
    { name: "llamaindex (default)",  p50: 312, p99: 980, qps: 410,  cost: 0.0014 },
    { name: "langchain (RetrievalQA)", p50: 428, p99: 1240, qps: 280, cost: 0.0018 },
    { name: "haystack 2",            p50: 248, p99: 720, qps: 620,  cost: 0.0012 },
    { name: "in-house (typical)",    p50: 520, p99: 1800, qps: 180, cost: 0.0022 },
  ];
  const max = { p50: 600, p99: 2000, qps: 1300 };
  return (
    <div>
      <h3 style={{ marginBottom: 8 }}>Benchmarks</h3>
      <p style={{ color: "var(--fg-mute)", fontSize: 14, marginBottom: 8 }}>
        2024 SQuAD subset · 1024 queries · claude-haiku-4.5 · pgvector · run on us-east-1 m7g.large
      </p>
      <div className="mono" style={{ fontSize: 11, color: "var(--fg-faint)", marginBottom: 22 }}>
        last run: 2026-05-15 17:42 UTC · <a style={{ color: "var(--accent)", cursor: "pointer" }}>reproduce →</a>
      </div>

      <div className="card" style={{ padding: 20 }}>
        {rows.map((r, i) => (
          <div key={i} style={{ padding: "14px 0", borderBottom: i < rows.length - 1 ? "1px dashed var(--line)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 10 }}>
              <span className="mono" style={{ fontSize: 13, fontWeight: r.ours ? 600 : 400, color: r.ours ? "var(--accent)" : "var(--fg)" }}>
                {r.ours && "★ "}{r.name}
              </span>
              <span style={{ flex: 1 }}></span>
              <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>${r.cost.toFixed(4)}/query</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr", gap: 24, alignItems: "center" }}>
              <BenchBar label="p50" value={r.p50} max={max.p50} unit="ms" highlight={r.ours} />
              <BenchBar label="p99" value={r.p99} max={max.p99} unit="ms" highlight={r.ours} />
              <BenchBar label="qps" value={r.qps} max={max.qps} unit="" highlight={r.ours} />
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginTop: 24 }}>
        {[
          { l: "throughput", v: "1,240 qps", d: "single-node" },
          { l: "p99 latency", v: "412ms", d: "incl. rerank + generate" },
          { l: "cost per 1k", v: "$0.90", d: "with semantic cache enabled" },
          { l: "recall @ 8", v: "94.2%", d: "SQuAD subset" },
        ].map((s) => (
          <div key={s.l} className="card" style={{ padding: 16 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.l}</div>
            <div className="mono" style={{ fontSize: 22, marginTop: 4 }}>{s.v}</div>
            <div style={{ fontSize: 12, color: "var(--fg-mute)", marginTop: 4 }}>{s.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BenchBar({ label, value, max, unit, highlight }: { label: string; value: number; max: number; unit: string; highlight?: boolean }) {
  const pct = (value / max) * 100;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", width: 24 }}>{label}</span>
      <div style={{ flex: 1, height: 6, background: "var(--bg-2)", borderRadius: 3, overflow: "hidden", position: "relative" }}>
        <div
          style={{
            height: "100%",
            width: pct + "%",
            background: highlight ? "var(--accent)" : "var(--fg-faint)",
            boxShadow: highlight ? "0 0 8px var(--accent-glow)" : "none",
          }}
        ></div>
      </div>
      <span className="mono" style={{ fontSize: 11, color: highlight ? "var(--accent)" : "var(--fg-2)", width: 60, textAlign: "right" }}>
        {value}{unit}
      </span>
    </div>
  );
}

function DependenciesTab() {
  const nodes = [
    { id: "rag", x: 280, y: 120, label: "rag-pipeline", core: true, version: "1.2.0", ext: false },
    { id: "embed", x: 80, y: 40, label: "embeddings", version: "1.1.1", core: false, ext: false },
    { id: "vs", x: 80, y: 120, label: "vector-search", version: "2.0.1", core: false, ext: false },
    { id: "cache", x: 80, y: 200, label: "semantic-cache", version: "1.1.0", core: false, ext: false },
    { id: "llm", x: 480, y: 80, label: "llm-router", version: "1.0.3", core: false, ext: false },
    { id: "obs", x: 480, y: 160, label: "observability", version: "1.0.0", core: false, ext: false },
    { id: "openai", x: 660, y: 40, label: "openai-sdk", ext: true, core: false, version: "" },
    { id: "anthropic", x: 660, y: 100, label: "anthropic-sdk", ext: true, core: false, version: "" },
    { id: "cohere", x: 660, y: 160, label: "cohere-sdk", ext: true, core: false, version: "" },
    { id: "redis", x: -50, y: 200, label: "ioredis", ext: true, core: false, version: "" },
  ];
  const edges: [string, string][] = [
    ["rag","embed"],["rag","vs"],["rag","cache"],["rag","llm"],["rag","obs"],
    ["embed","openai"],["llm","anthropic"],["llm","openai"],["cache","redis"],["rag","cohere"],
  ];
  return (
    <div>
      <h3 style={{ marginBottom: 8 }}>Dependency graph</h3>
      <p style={{ color: "var(--fg-mute)", fontSize: 14, marginBottom: 24 }}>
        Sayonara primitives in green, external SDKs in muted. All bundle weights resolved at install.
      </p>
      <div className="card" style={{ padding: 20, position: "relative", overflow: "hidden", background: "var(--bg-1)" }}>
        <div className="dot-bg" style={{ position: "absolute", inset: 0, opacity: 0.3 }}></div>
        <svg viewBox="-100 0 900 280" style={{ width: "100%", height: 320, position: "relative" }}>
          {edges.map(([a, b], i) => {
            const A = nodes.find((n) => n.id === a)!;
            const B = nodes.find((n) => n.id === b)!;
            return (
              <line
                key={i}
                x1={A.x + 60}
                y1={A.y + 14}
                x2={B.x + 60}
                y2={B.y + 14}
                stroke="var(--line-3)"
                strokeWidth="1"
                strokeDasharray={B.ext ? "3 3" : "0"}
              />
            );
          })}
          {nodes.map((n) => (
            <g key={n.id}>
              <rect
                x={n.x}
                y={n.y}
                width="120"
                height="28"
                rx="6"
                fill={n.core ? "rgba(52,211,153,0.10)" : n.ext ? "var(--bg-3)" : "var(--bg-2)"}
                stroke={n.core ? "var(--accent)" : n.ext ? "var(--line-2)" : "rgba(52,211,153,0.4)"}
              />
              <text
                x={n.x + 10}
                y={n.y + 18}
                fontFamily="var(--font-mono)"
                fontSize="11"
                fill={n.core ? "var(--accent)" : n.ext ? "var(--fg-mute)" : "var(--fg)"}
              >
                {n.label}
              </text>
              {n.version && (
                <text
                  x={n.x + 110}
                  y={n.y + 18}
                  fontFamily="var(--font-mono)"
                  fontSize="9"
                  fill="var(--fg-faint)"
                  textAnchor="end"
                >
                  {n.version}
                </text>
              )}
            </g>
          ))}
        </svg>
        <div
          style={{
            display: "flex",
            gap: 18,
            fontSize: 11,
            color: "var(--fg-mute)",
            paddingTop: 12,
            borderTop: "1px dashed var(--line)",
            fontFamily: "var(--font-mono)",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 14, height: 8, background: "rgba(52,211,153,0.10)", border: "1px solid var(--accent)", borderRadius: 2 }}></span>
            this component
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 14, height: 8, background: "var(--bg-2)", border: "1px solid rgba(52,211,153,0.4)", borderRadius: 2 }}></span>
            sayonara dependency
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 14, height: 8, background: "var(--bg-3)", border: "1px dashed var(--line-2)", borderRadius: 2 }}></span>
            external SDK
          </span>
        </div>
      </div>
    </div>
  );
}

function ExamplesTab() {
  return (
    <div>
      <h3 style={{ marginBottom: 8 }}>Examples</h3>
      <p style={{ color: "var(--fg-mute)", fontSize: 14, marginBottom: 24 }}>
        Real-world patterns. All examples are runnable in the playground.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { title: "Streaming chat with citations", icon: "ai", tags: ["streaming","citations"], desc: "Server-sent events streaming, with citation markers in-band." },
          { title: "Multi-tenant RAG", icon: "users", tags: ["isolation","rbac"], desc: "Per-tenant vector namespaces with RLS-enforced retrieval." },
          { title: "Hybrid keyword + vector", icon: "filter", tags: ["bm25","hybrid"], desc: "Combine BM25 with dense embeddings for higher recall on technical terms." },
          { title: "Citations as React components", icon: "code", tags: ["react","ui"], desc: "Render inline citation pills that link back to source documents." },
          { title: "RAG over GitHub repos", icon: "github", tags: ["ingest","code"], desc: "Index a code repository with structure-aware chunking." },
          { title: "Cost-optimized routing", icon: "bolt", tags: ["llm-router","cache"], desc: "Cheap model for retrieval, expensive model only for hard cases." },
        ].map((e, i) => (
          <div key={i} className="card hover" style={{ padding: 20, cursor: "pointer" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <span
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 7,
                  background: "var(--bg-3)",
                  color: "var(--accent)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Icon name={e.icon as never} size={14} />
              </span>
              <span style={{ fontWeight: 500 }}>{e.title}</span>
            </div>
            <div style={{ color: "var(--fg-mute)", fontSize: 13 }}>{e.desc}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
              {e.tags.map((t) => (
                <span key={t} className="tag" style={{ fontSize: 10 }}>#{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ObservabilityTab() {
  return (
    <div>
      <h3 style={{ marginBottom: 8 }}>Observability</h3>
      <p style={{ color: "var(--fg-mute)", fontSize: 14, marginBottom: 24 }}>
        Every primitive emits OTLP traces, structured logs, and metrics. Live from your last 100 queries.
      </p>

      <div className="card" style={{ padding: 18, marginBottom: 14 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>
          Trace · 9f4a2c7b · 412ms · 6 spans
        </div>
        <TraceWaterfall />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <div className="card" style={{ padding: 18 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
            Throughput (last 1h)
          </div>
          <Sparkline
            data={[420,512,488,520,602,580,640,712,680,720,810,840,870,920,1040,1100,1180,1240]}
            width={400}
            height={60}
          />
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", marginTop: 6 }}>
            1,240 qps current · 920 avg · 1,240 peak
          </div>
        </div>
        <div className="card" style={{ padding: 18 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 12 }}>
            Latency p50 / p99
          </div>
          <Sparkline
            data={[180,182,178,184,190,186,184,188,182,176,184,190,196,200,184,176,180,184]}
            width={400}
            height={60}
            color="var(--info)"
          />
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", marginTop: 6 }}>p50: 184ms · p99: 412ms</div>
        </div>
      </div>
    </div>
  );
}

function TraceWaterfall() {
  const spans = [
    { name: "rag.query",        start: 0,   dur: 412, color: "var(--accent)", depth: 0 },
    { name: "embed.create",     start: 4,   dur: 38,  color: "var(--violet)", depth: 1 },
    { name: "vectorStore.search", start: 44, dur: 42,  color: "var(--info)",   depth: 1 },
    { name: "rerank.cohere",    start: 88,  dur: 72,  color: "var(--warn)",   depth: 1 },
    { name: "cache.lookup",     start: 162, dur: 8,   color: "var(--fg-mute)", depth: 1 },
    { name: "llm.stream",       start: 172, dur: 238, color: "var(--violet)", depth: 1 },
  ];
  return (
    <div>
      {spans.map((s, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: "200px 1fr 80px", gap: 12, padding: "4px 0", fontSize: 12, alignItems: "center" }}>
          <span className="mono" style={{ color: "var(--fg-2)", paddingLeft: s.depth * 14 }}>{s.depth > 0 && "└─ "}{s.name}</span>
          <div style={{ position: "relative", height: 18, background: "var(--bg-2)", borderRadius: 3 }}>
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: (s.start / 412 * 100) + "%",
                width: (s.dur / 412 * 100) + "%",
                background: s.color,
                opacity: 0.7,
                borderRadius: 3,
              }}
            ></div>
          </div>
          <span className="mono" style={{ color: "var(--fg-mute)", fontSize: 11, textAlign: "right" }}>{s.dur}ms</span>
        </div>
      ))}
    </div>
  );
}
