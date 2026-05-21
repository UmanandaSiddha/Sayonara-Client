import Link from "next/link";
import Section from "@/components/Section";
import Icon from "@/components/Icon";
import Terminal from "@/components/Terminal";
import CodeBlock from "@/components/CodeBlock";
import Sparkline from "@/components/Sparkline";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";

export default function LandingPage() {
  return (
    <div data-screen-label="Landing">
      {/* HERO */}
      <section style={{ position: "relative", overflow: "hidden", borderBottom: "1px solid var(--line)" }}>
        <span className="glow-halo" style={{ width: 600, height: 600, background: "var(--accent)", top: -200, left: "30%", opacity: 0.18 }}></span>
        <span className="glow-halo" style={{ width: 400, height: 400, background: "var(--violet)", top: 100, right: "10%", opacity: 0.08 }}></span>
        <div
          className="grid-bg"
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.7,
            maskImage: "radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)",
          }}
        ></div>

        <Section style={{ position: "relative", padding: "72px 28px 96px" }}>
          {/* Announce strip */}
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 40 }}>
            <div className="glass" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "5px 5px 5px 14px", borderRadius: 999, fontSize: 12 }}>
              <span className="tag accent" style={{ padding: "1px 8px", fontSize: 10 }}>NEW</span>
              <span style={{ color: "var(--fg-2)" }}>Sayonara 0.42 — Durable workflows, GA</span>
              <Link href="/changelog" style={{ display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 999, background: "var(--bg-3)", color: "var(--fg-mute)" }}>
                Read changelog <Icon name="arrowR" size={11} />
              </Link>
            </div>
          </div>

          <div style={{ textAlign: "center", maxWidth: 980, margin: "0 auto" }}>
            <h1 style={{ fontSize: 84, letterSpacing: "-0.045em", lineHeight: 0.98 }}>
              Composable backend<br />
              primitives for{" "}
              <span style={{
                background: "linear-gradient(135deg, var(--accent) 0%, var(--violet) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                fontStyle: "italic",
                fontWeight: 400,
              }}>AI-native</span> systems.
            </h1>
            <p style={{ fontSize: 20, color: "var(--fg-mute)", marginTop: 28, maxWidth: 680, marginLeft: "auto", marginRight: "auto", textWrap: "balance" }}>
              RAG, vector search, durable workflows, queues, auth, ingestion — install with one command,
              wire together in code, run on any cloud. Built for engineers shipping production AI.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
              <Link href="/onboarding" className="btn primary lg">
                Start building <Icon name="arrowR" size={13} />
              </Link>
              <Link href="/docs" className="btn lg">
                <Icon name="book" size={13} /> Read the docs
              </Link>
            </div>

            <div style={{ display: "flex", justifyContent: "center", marginTop: 28 }}>
              <div className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 14, padding: "10px 16px", border: "1px solid var(--line)", background: "var(--bg-1)", borderRadius: 8, fontSize: 13 }}>
                <span style={{ color: "var(--fg-faint)" }}>$</span>
                <span><span style={{ color: "var(--accent)" }}>npx</span> sayonara init</span>
                <span style={{ color: "var(--fg-faint)" }}>—</span>
                <span style={{ color: "var(--fg-mute)" }}>or grab a single primitive</span>
                <span style={{ color: "var(--fg-faint)" }}>›</span>
                <span><span style={{ color: "var(--accent)" }}>npx</span> sayonara add rag</span>
              </div>
            </div>
          </div>

          {/* Hero terminal + diagram */}
          <div style={{ marginTop: 72, display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 18, position: "relative" }}>
            <Terminal
              lines={[
                { kind: "cmd", text: "npx sayonara add rag-pipeline" },
                { kind: "out", text: "✓ Resolved 3 dependencies", color: "var(--fg-mute)", delay: 250 },
                { kind: "out", text: "✓ Wrote sayonara/rag.ts", color: "var(--accent)", delay: 180 },
                { kind: "out", text: "✓ Updated .env.example", color: "var(--accent)", delay: 180 },
                { kind: "out", text: "✓ Installed @sayonara/rag@1.2.0", color: "var(--accent)", delay: 240 },
                { kind: "out", text: "", delay: 80 },
                { kind: "out", text: "→ Try it:", color: "var(--fg-2)", delay: 200 },
                { kind: "cmd", text: 'curl localhost:3000/api/rag -d \'{"q":"refunds"}\'' },
                { kind: "out", text: '{ "answer": "Refunds processed in 5–7 days...", "sources": [...] }', color: "var(--info)", delay: 600 },
              ]}
              height={340}
            />

            <div className="card" style={{ padding: 20, position: "relative", overflow: "hidden" }}>
              <span className="crosshair-corner tl"></span><span className="crosshair-corner tr"></span>
              <span className="crosshair-corner bl"></span><span className="crosshair-corner br"></span>
              <div className="section-label">Architecture</div>
              <div className="mono" style={{ marginTop: 6, fontSize: 13, color: "var(--fg-mute)" }}>flow: request → rag-pipeline → response</div>
              <ArchitectureDiagram />
            </div>
          </div>

          {/* Trust line */}
          <div style={{ marginTop: 72, paddingTop: 32, borderTop: "1px dashed var(--line-2)" }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--fg-faint)", textAlign: "center", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 22 }}>
              Trusted by engineering teams at
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, opacity: 0.5, filter: "grayscale(1)" }}>
              {["NORDIC AI","Lattice/9","FERMION","clearpath","substr.","Hangar 2","Northwind","luminos"].map((name) => (
                <div key={name} className="mono" style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.02em", color: "var(--fg-2)" }}>{name}</div>
              ))}
            </div>
          </div>
        </Section>
      </section>

      {/* Stats strip */}
      <section style={{ borderBottom: "1px solid var(--line)", background: "var(--bg-1)" }}>
        <Section style={{ padding: "40px 28px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--line)" }}>
          {[
            { v: "12.4k", l: "GitHub stars", spark: [12,14,16,18,19,22,28,32,38,44,52,68,82,96,112,124] as number[] },
            { v: "84", l: "Primitives shipped", spark: undefined as number[] | undefined },
            { v: "1.2M", l: "Daily executions", spark: undefined as number[] | undefined },
            { v: "230+", l: "Contributors", spark: undefined as number[] | undefined },
          ].map((s, i) => (
            <div key={i} style={{ background: "var(--bg-0)", padding: "12px 24px", display: "flex", alignItems: "center", gap: 18 }}>
              <div>
                <div className="mono" style={{ fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em" }}>{s.v}</div>
                <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.l}</div>
              </div>
              {s.spark && <div style={{ marginLeft: "auto" }}><Sparkline data={s.spark} width={100} height={32} /></div>}
            </div>
          ))}
        </Section>
      </section>

      {/* PRIMITIVES */}
      <section style={{ borderBottom: "1px solid var(--line)", padding: "96px 0" }}>
        <Section>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 48 }}>
            <div>
              <div className="section-label">Primitives</div>
              <h2 style={{ marginTop: 14, maxWidth: 700 }}>Everything you need, nothing you don&apos;t.</h2>
              <p style={{ color: "var(--fg-mute)", maxWidth: 540, marginTop: 14, fontSize: 16 }}>
                Each primitive is a self-contained module. Drop in just the pieces you need — no monolith, no lock-in.
              </p>
            </div>
            <Link href="/components" className="btn">
              All 84 components <Icon name="arrowR" size={12} />
            </Link>
          </div>

          <PrimitiveGrid />
        </Section>
      </section>

      {/* CODE EXAMPLE */}
      <section style={{ borderBottom: "1px solid var(--line)", padding: "96px 0", background: "var(--bg-1)" }}>
        <Section style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 72, alignItems: "center" }}>
          <div>
            <div className="section-label">Developer experience</div>
            <h2 style={{ marginTop: 14 }}>Code-first. Composable. Type-safe.</h2>
            <p style={{ color: "var(--fg-mute)", marginTop: 18, fontSize: 16 }}>
              Wire primitives together in the language you already use. Full TypeScript types, generated SDKs,
              auto-completion in your editor, and a CLI that scaffolds production-ready code.
            </p>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                ["Drop-in primitives", "Each component is independently versioned and importable"],
                ["Bring your own infra", "Postgres, Redis, S3 — or use our managed runtime"],
                ["Observable by default", "Traces, metrics, logs — wired up automatically"],
                ["Schema-first", "Zod / Pydantic types flow end-to-end"],
              ].map(([h, p], i) => (
                <div key={i} style={{ display: "flex", gap: 14, padding: "12px 0", borderBottom: "1px dashed var(--line)" }}>
                  <span style={{ width: 22, height: 22, borderRadius: 5, background: "var(--bg-3)", display: "flex", alignItems: "center", justifyContent: "center", color: "var(--accent)", flexShrink: 0, marginTop: 2 }}>
                    <Icon name="check" size={12} strokeWidth={2.2} />
                  </span>
                  <div>
                    <div style={{ fontWeight: 500 }}>{h}</div>
                    <div style={{ color: "var(--fg-mute)", fontSize: 13 }}>{p}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <CodeBlock
            title="example.ts"
            langs={{
              TypeScript: `import { rag, vectorStore, queue } from "@sayonara/core";

// Compose primitives like LEGO
const docs = vectorStore({
  provider: "pgvector",
  embedding: "openai/text-embedding-3-small",
});

const pipeline = rag({
  store: docs,
  llm: "anthropic/claude-haiku-4.5",
  rerank: "cohere/rerank-3",
  cache: "redis://localhost",
});

export const ask = queue.task("ask", async (q: string) => {
  const result = await pipeline.query(q);
  return { answer: result.text, sources: result.citations };
});`,
              Python: `from sayonara import rag, vector_store, queue

# Compose primitives like LEGO
docs = vector_store(
    provider="pgvector",
    embedding="openai/text-embedding-3-small",
)

pipeline = rag(
    store=docs,
    llm="anthropic/claude-haiku-4.5",
    rerank="cohere/rerank-3",
    cache="redis://localhost",
)

@queue.task("ask")
async def ask(q: str):
    result = await pipeline.query(q)
    return {"answer": result.text, "sources": result.citations}`,
              CLI: `# 1. Initialize a Sayonara workspace
npx sayonara init my-app

# 2. Add the primitives you need
npx sayonara add rag vector-store queue auth

# 3. Run locally with hot reload
npx sayonara dev

# 4. Deploy when ready
npx sayonara deploy --env production`,
            }}
            defaultLang="TypeScript"
            showLineNumbers
          />
        </Section>
      </section>

      {/* INTEGRATIONS */}
      <section style={{ borderBottom: "1px solid var(--line)", padding: "96px 0" }}>
        <Section>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Integrations</div>
            <h2 style={{ marginTop: 14 }}>Plays nicely with your stack.</h2>
            <p style={{ color: "var(--fg-mute)", maxWidth: 580, margin: "14px auto 0", fontSize: 16 }}>
              First-class adapters for the tools you already run in production. Swap providers without rewriting your code.
            </p>
          </div>

          <IntegrationsGrid />
        </Section>
      </section>

      {/* COMMUNITY */}
      <section style={{ borderBottom: "1px solid var(--line)", padding: "96px 0", background: "var(--bg-1)" }}>
        <Section>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 64, alignItems: "flex-start" }}>
            <div style={{ position: "sticky", top: 96 }}>
              <div className="section-label">Open source</div>
              <h2 style={{ marginTop: 14 }}>Built in public. Run anywhere.</h2>
              <p style={{ color: "var(--fg-mute)", marginTop: 18, fontSize: 16 }}>
                Apache 2.0 from day one. Self-host the runtime, run on our managed platform, or both.
                Every primitive is open source and audited.
              </p>
              <div style={{ display: "flex", gap: 8, marginTop: 24 }}>
                <button className="btn"><Icon name="github" size={13} /> Star on GitHub</button>
                <button className="btn"><Icon name="discord" size={13} /> Join Discord</button>
              </div>

              <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1, background: "var(--line)", border: "1px solid var(--line)" }}>
                {[
                  ["12.4k", "stars"],
                  ["1.8k", "forks"],
                  ["230", "contributors"],
                  ["4.2k", "Discord members"],
                ].map(([v, l], i) => (
                  <div key={i} style={{ padding: 18, background: "var(--bg-1)" }}>
                    <div className="mono" style={{ fontSize: 24, fontWeight: 500 }}>{v}</div>
                    <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase" }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <TestimonialGrid />
              <div style={{ marginTop: 32 }}>
                <div className="section-label" style={{ marginBottom: 14 }}>Top contributors this month</div>
                <ContributorRow />
              </div>
            </div>
          </div>
        </Section>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", padding: "120px 0", overflow: "hidden" }}>
        <span className="glow-halo" style={{ width: 800, height: 400, background: "var(--accent)", top: 0, left: "50%", transform: "translateX(-50%)", opacity: 0.18 }}></span>
        <div className="dot-bg" style={{ position: "absolute", inset: 0, opacity: 0.4 }}></div>
        <Section style={{ position: "relative", textAlign: "center" }}>
          <h2 style={{ fontSize: 64, letterSpacing: "-0.04em" }}>Ship the backend. Skip the boilerplate.</h2>
          <p style={{ color: "var(--fg-mute)", fontSize: 18, marginTop: 18 }}>One command to start. Zero lock-in.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, marginTop: 36 }}>
            <Link href="/onboarding" className="btn primary lg">
              Get started — it&apos;s free <Icon name="arrowR" size={13} />
            </Link>
            <Link href="/docs" className="btn lg">
              <Icon name="book" size={13} /> Read the docs
            </Link>
          </div>
          <div className="mono" style={{ marginTop: 28, color: "var(--fg-faint)", fontSize: 12 }}>
            No credit card · Free up to 100k invocations · Self-host forever
          </div>
        </Section>
      </section>
    </div>
  );
}

function PrimitiveGrid() {
  const items: { icon: import("@/types/icons").IconName; title: string; tag: string; desc: string; mini: string; featured?: boolean }[] = [
    { icon: "spark",    title: "rag-pipeline",    tag: "AI",            desc: "Retrieval + rerank + generation with citation tracking, in one composable.", mini: `const p = rag({ store, llm });`, featured: true },
    { icon: "db",       title: "vector-search",   tag: "Storage",       desc: "HNSW & IVF indexes. Hybrid sparse/dense scoring. pgvector or managed.",     mini: `await docs.search("...", { k: 8 });` },
    { icon: "workflow", title: "workflows",       tag: "Orchestration", desc: "Durable execution. Retries, fan-out, human-in-the-loop. Visual debugger.", mini: `workflow.task("send-email", ...)` },
    { icon: "lock",     title: "auth",            tag: "Identity",      desc: "OAuth, magic links, OIDC, RBAC. Drop-in providers for 30+ services.",       mini: `auth.signIn("github")` },
    { icon: "queue",    title: "queue",           tag: "Infra",         desc: "Distributed task queue with priority, scheduling, rate limits, and DLQ.",   mini: `queue.enqueue(job, { priority: 10 })` },
    { icon: "plug",     title: "ingest",          tag: "Pipelines",     desc: "Connect Notion, Drive, GitHub, S3, Stripe — keep state in sync, batched.", mini: `ingest.from("notion").every("1h")` },
    { icon: "eye",      title: "observability",   tag: "Ops",           desc: "Distributed traces, structured logs, metrics. OTLP out of the box.",       mini: `trace.span("rag.retrieve", () => ...)` },
    { icon: "bolt",     title: "semantic-cache",  tag: "AI",            desc: "LLM response cache keyed on embedding similarity. Cuts cost 40–80%.",      mini: `cache.wrap(llm, { sim: 0.92 })` },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 1, background: "var(--line)", border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden" }}>
      {items.map((it, i) => (
        <Link
          key={i}
          href={`/components/${it.title}`}
          className="card hover"
          style={{
            padding: 24,
            background: it.featured ? "linear-gradient(180deg, rgba(52,211,153,0.05), var(--bg-1))" : "var(--bg-1)",
            gridColumn: it.featured ? "span 2" : "span 1",
            gridRow: it.featured ? "span 2" : "auto",
            borderRadius: 0,
            border: "none",
            display: "flex",
            flexDirection: "column",
            cursor: "pointer",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: it.featured ? 18 : 14 }}>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: it.featured ? "rgba(52,211,153,0.12)" : "var(--bg-3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--accent)",
              }}
            >
              <Icon name={it.icon} size={15} />
            </span>
            <span className="tag" style={{ fontSize: 10 }}>{it.tag}</span>
          </div>
          <div className="mono" style={{ fontSize: it.featured ? 22 : 16, fontWeight: 500, letterSpacing: "-0.02em" }}>{it.title}</div>
          <div style={{ color: "var(--fg-mute)", marginTop: 6, fontSize: it.featured ? 15 : 13, maxWidth: it.featured ? 480 : "100%", flex: 1 }}>{it.desc}</div>
          <div
            className="mono"
            style={{
              marginTop: 16,
              padding: "8px 12px",
              fontSize: 11.5,
              background: "var(--bg-2)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              color: "var(--accent)",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {it.mini}
          </div>
          {it.featured && (
            <div style={{ marginTop: 24 }}>
              <ArchitectureDiagram />
            </div>
          )}
        </Link>
      ))}
    </div>
  );
}

function IntegrationsGrid() {
  const integrations = [
    { name: "Postgres", cat: "Storage" },
    { name: "Redis", cat: "Cache" },
    { name: "OpenAI", cat: "LLM" },
    { name: "Anthropic", cat: "LLM" },
    { name: "Cohere", cat: "Rerank" },
    { name: "Pinecone", cat: "Vector" },
    { name: "pgvector", cat: "Vector" },
    { name: "Weaviate", cat: "Vector" },
    { name: "S3", cat: "Storage" },
    { name: "GCS", cat: "Storage" },
    { name: "Stripe", cat: "Billing" },
    { name: "GitHub", cat: "Source" },
    { name: "Notion", cat: "Docs" },
    { name: "Slack", cat: "Notify" },
    { name: "Sentry", cat: "Errors" },
    { name: "Datadog", cat: "Obs" },
    { name: "Kafka", cat: "Stream" },
    { name: "RabbitMQ", cat: "Queue" },
    { name: "Temporal", cat: "Workflow" },
    { name: "Clerk", cat: "Auth" },
    { name: "Auth0", cat: "Auth" },
    { name: "Vercel", cat: "Runtime" },
    { name: "AWS", cat: "Cloud" },
    { name: "Cloudflare", cat: "Edge" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 1, background: "var(--line)", border: "1px solid var(--line)", borderRadius: 12, overflow: "hidden" }}>
      {integrations.map((it) => (
        <div
          key={it.name}
          style={{
            padding: "24px 18px",
            background: "var(--bg-0)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 10,
            minHeight: 120,
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 8,
              background: "var(--bg-2)",
              border: "1px solid var(--line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--fg-2)",
              fontFamily: "var(--font-mono)",
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            {it.name[0]}
          </div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>{it.name}</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)" }}>{it.cat}</div>
        </div>
      ))}
    </div>
  );
}

function TestimonialGrid() {
  const quotes = [
    { quote: "Replaced 6 internal services in a weekend. The composability is real — every primitive does one thing and gets out of the way.", author: "Anjali Rao", role: "Staff Engineer · Substr.io", avatar: "AR" },
    { quote: "Watching the workflow visualizer animate a fanout-fanin actually made our PM understand backpressure for the first time.", author: "Marcus Behr", role: "Tech Lead · Fermion", avatar: "MB" },
    { quote: "We dropped LLM costs 62% the day we turned on semantic-cache. The default similarity threshold is sane out of the box.", author: "Yuki Okonkwo", role: "Cofounder · Hangar 2", avatar: "YO" },
    { quote: "Self-host or managed, identical API. Audit-ready logging. The Apache 2.0 license made legal stand down in 10 minutes.", author: "Priya Linde", role: "Director of Platform · Nordic AI", avatar: "PL" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
      {quotes.map((q, i) => (
        <div key={i} className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 18 }}>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.55, color: "var(--fg)" }}>&quot;{q.quote}&quot;</p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: "auto" }}>
            <span
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: `oklch(0.42 0.08 ${100 + i * 50})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                fontWeight: 600,
              }}
            >
              {q.avatar}
            </span>
            <div>
              <div style={{ fontWeight: 500, fontSize: 13 }}>{q.author}</div>
              <div style={{ color: "var(--fg-mute)", fontSize: 12 }}>{q.role}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function ContributorRow() {
  const names = ["sami-k","jzhao","mfaridi","priya.l","dmtri","linus-w","ayoade","echo42","keilin","brn-dev","quincy","xtina","oguz","rb-9","mlrs"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
      {names.map((n, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "5px 10px 5px 5px",
            border: "1px solid var(--line)",
            background: "var(--bg-1)",
            borderRadius: 999,
          }}
        >
          <span
            style={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              background: `oklch(0.55 0.12 ${30 + i * 23})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontFamily: "var(--font-mono)",
              color: "#000",
              fontWeight: 700,
            }}
          >
            {n[0]}
          </span>
          <span className="mono" style={{ fontSize: 11.5, color: "var(--fg-2)" }}>{n}</span>
          <span className="mono" style={{ fontSize: 10, color: "var(--accent)" }}>+{Math.floor(120 - i * 6)}</span>
        </div>
      ))}
    </div>
  );
}
