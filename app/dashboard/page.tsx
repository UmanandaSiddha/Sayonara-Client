"use client";

import { useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import Sparkline from "@/components/Sparkline";
import type { IconName } from "@/types/icons";

type Section = "overview" | "keys" | "usage" | "logs" | "workflows" | "components" | "team" | "billing" | "settings";

export default function DashboardPage() {
  const [section, setSection] = useState<Section>("overview");

  return (
    <div
      data-screen-label="Dashboard"
      style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: "calc(100vh - 60px)" }}
    >
      <aside
        style={{
          borderRight: "1px solid var(--line)",
          padding: "20px 0",
          background: "var(--bg-0)",
          position: "sticky",
          top: 60,
          height: "calc(100vh - 60px)",
          overflowY: "auto",
        }}
      >
        <div style={{ padding: "0 14px 16px" }}>
          <div className="card" style={{ padding: "8px 10px", display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <span style={{ width: 22, height: 22, borderRadius: 5, background: "linear-gradient(135deg, var(--accent), var(--violet))" }}></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>acme-prod</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)" }}>org_2hH4xM · pro</div>
            </div>
            <Icon name="chevron" size={12} color="var(--fg-mute)" />
          </div>
        </div>

        <div style={{ height: 1, background: "var(--line)" }}></div>

        <nav style={{ padding: "16px 8px" }}>
          {([
            { id: "overview", label: "Overview", icon: "chart" },
            { id: "keys", label: "API keys", icon: "key" },
            { id: "usage", label: "Usage", icon: "activity" },
            { id: "logs", label: "Logs", icon: "terminal" },
            { id: "workflows", label: "Workflows", icon: "workflow" },
            { id: "components", label: "Installed", icon: "package" },
            { id: "team", label: "Team", icon: "users" },
            { id: "billing", label: "Billing", icon: "key" },
            { id: "settings", label: "Settings", icon: "settings" },
          ] as { id: Section; label: string; icon: IconName }[]).map((it) => (
            <a
              key={it.id}
              onClick={() => setSection(it.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "7px 10px",
                borderRadius: 6,
                color: section === it.id ? "var(--fg)" : "var(--fg-mute)",
                background: section === it.id ? "var(--bg-2)" : "transparent",
                fontSize: 13,
                cursor: "pointer",
                marginBottom: 1,
              }}
            >
              <Icon name={it.icon} size={13} />
              <span>{it.label}</span>
            </a>
          ))}
        </nav>

        <div style={{ padding: "12px 14px", marginTop: "auto" }}>
          <div className="card" style={{ padding: 12, fontSize: 12 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
              Plan · Pro
            </div>
            <div style={{ height: 4, background: "var(--bg-3)", borderRadius: 2, overflow: "hidden", marginBottom: 6 }}>
              <div style={{ width: "62%", height: "100%", background: "var(--accent)" }}></div>
            </div>
            <div style={{ color: "var(--fg-mute)", fontSize: 11 }}>62k / 100k invocations this month</div>
            <button className="btn sm" style={{ width: "100%", marginTop: 8, justifyContent: "center" }}>
              Upgrade
            </button>
          </div>
        </div>
      </aside>

      <main style={{ padding: "28px 32px", background: "var(--bg-0)" }}>
        {section === "overview" && <DashOverview />}
        {section === "keys" && <DashKeys />}
        {section === "usage" && <DashUsage />}
        {section === "logs" && <DashLogs />}
        {section !== "overview" && section !== "keys" && section !== "usage" && section !== "logs" && (
          <DashPlaceholder section={section} />
        )}
      </main>
    </div>
  );
}

function DashOverview() {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Production · us-east-1
          </div>
          <h1 style={{ fontSize: 32, letterSpacing: "-0.03em", marginTop: 6 }}>Overview</h1>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--fg-mute)" }}>
            <span className="live-dot"></span> all systems operational
          </span>
          <select
            style={{
              background: "var(--bg-2)",
              border: "1px solid var(--line)",
              color: "var(--fg)",
              padding: "5px 10px",
              borderRadius: 6,
              fontSize: 12,
              fontFamily: "var(--font-mono)",
            }}
            defaultValue="last 24 hours"
          >
            <option>last 24 hours</option>
            <option>last 7 days</option>
            <option>last 30 days</option>
          </select>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, marginBottom: 24 }}>
        {[
          { l: "Invocations", v: "62,418", d: "+12.4%", spark: [12,14,18,22,24,28,32,40,52,64,72,82,94,108,128,152,168], color: "var(--accent)" },
          { l: "p99 latency", v: "412ms", d: "−8ms", spark: [420,418,420,422,418,412,408,412,414,412,408,412,410,412,414,412,410], color: "var(--info)" },
          { l: "Error rate", v: "0.03%", d: "−0.02%", spark: [0.06,0.05,0.04,0.04,0.03,0.04,0.03,0.03,0.04,0.03,0.03,0.03,0.02,0.03,0.03,0.03,0.03], color: "var(--warn)" },
          { l: "Cost", v: "$148.40", d: "$240 forecasted", spark: [4,6,8,10,12,16,18,22,28,34,42,50,62,72,82,98,118], color: "var(--violet)" },
        ].map((s) => (
          <div key={s.l} className="card" style={{ padding: 16 }}>
            <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{s.l}</div>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, marginTop: 6 }}>
              <div className="mono" style={{ fontSize: 24, fontWeight: 500 }}>{s.v}</div>
              <div className="mono" style={{ fontSize: 11, color: s.d.startsWith("−") || s.d.startsWith("-") ? "var(--accent)" : "var(--fg-mute)", marginBottom: 4 }}>
                {s.d}
              </div>
            </div>
            <div style={{ marginTop: 10 }}>
              <Sparkline data={s.spark} width={200} height={36} color={s.color} />
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 22, marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", marginBottom: 16 }}>
          <div>
            <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Invocations by primitive
            </div>
            <div style={{ fontSize: 13, color: "var(--fg-mute)", marginTop: 4 }}>62,418 total · 1.4M last 30 days</div>
          </div>
          <div style={{ flex: 1 }}></div>
          <div style={{ display: "flex", gap: 14, fontSize: 12 }}>
            {[
              { name: "rag-pipeline", color: "var(--accent)" },
              { name: "vector-search", color: "var(--info)" },
              { name: "queue", color: "var(--violet)" },
              { name: "auth", color: "var(--warn)" },
            ].map((l) => (
              <span key={l.name} style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fg-mute)" }}>
                <span className="dot" style={{ background: l.color }}></span>
                <span className="mono">{l.name}</span>
              </span>
            ))}
          </div>
        </div>
        <StackedAreaChart />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 12 }}>
        <div className="card" style={{ padding: 22 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>
            Recent activity
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              { actor: "rag-pipeline", action: "deployed v1.2.0", time: "2m ago", status: "ok" },
              { actor: "alex@acme.dev", action: "rotated API key sk_live_…3afc", time: "14m ago", status: "warn" },
              { actor: "workflow-orchestrator", action: "completed 1,240 runs", time: "1h ago", status: "ok" },
              { actor: "vector-search", action: "reindexed 'support-docs' (24,820 docs)", time: "3h ago", status: "ok" },
              { actor: "queue", action: "dead-lettered 3 jobs in send-email", time: "5h ago", status: "err" },
              { actor: "auth", action: "added Google OAuth provider", time: "1d ago", status: "ok" },
            ].map((a, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "10px 0",
                  borderBottom: i < 5 ? "1px dashed var(--line)" : "none",
                  fontSize: 13,
                }}
              >
                <span
                  className="dot"
                  style={{
                    background:
                      a.status === "ok" ? "var(--accent)" : a.status === "warn" ? "var(--warn)" : "var(--err)",
                  }}
                ></span>
                <span className="mono" style={{ fontSize: 12, color: "var(--fg-2)" }}>{a.actor}</span>
                <span style={{ color: "var(--fg-mute)", flex: 1 }}>{a.action}</span>
                <span className="mono" style={{ fontSize: 11, color: "var(--fg-faint)" }}>{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 14 }}>
            Top routes by p99
          </div>
          {[
            { name: "POST /api/rag/query", p99: 412, count: 24820 },
            { name: "POST /api/workflows/run", p99: 380, count: 8920 },
            { name: "GET /api/vector/search", p99: 184, count: 18204 },
            { name: "POST /api/auth/callback", p99: 92, count: 4120 },
            { name: "GET /api/queue/status", p99: 48, count: 7220 },
          ].map((r, i) => (
            <div key={i} style={{ padding: "8px 0", borderBottom: i < 4 ? "1px dashed var(--line)" : "none" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span className="mono" style={{ fontSize: 12, color: "var(--fg-2)" }}>{r.name}</span>
                <span className="mono" style={{ fontSize: 12, color: "var(--accent)" }}>{r.p99}ms</span>
              </div>
              <div style={{ height: 4, background: "var(--bg-2)", borderRadius: 2 }}>
                <div style={{ height: "100%", width: (r.p99 / 412 * 100) + "%", background: "var(--accent)", opacity: 0.6, borderRadius: 2 }}></div>
              </div>
              <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", marginTop: 4 }}>{r.count.toLocaleString()} requests</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const SERIES_SEED = [
  [44, 58, 64, 56, 50, 56, 64, 70, 66, 58, 54, 60, 68, 72, 74, 70, 64, 56, 50, 54, 62, 70, 78, 76, 68, 60, 56, 60, 68, 74, 80, 78, 72, 64, 58, 60, 66, 72, 78, 76, 70, 64, 60, 64, 70, 76, 82, 80, 74, 66, 60, 62, 68, 76, 82, 84, 80, 74, 68, 70],
  [25, 30, 36, 38, 34, 28, 26, 30, 36, 38, 36, 32, 28, 26, 30, 36, 38, 36, 32, 28, 26, 30, 36, 38, 34, 28, 26, 30, 36, 38, 36, 32, 28, 26, 30, 36, 38, 36, 32, 28, 26, 30, 36, 38, 34, 28, 26, 30, 36, 38, 36, 32, 28, 26, 30, 36, 38, 36, 32, 28],
  [18, 21, 24, 25, 23, 20, 18, 19, 22, 25, 24, 21, 19, 18, 20, 23, 25, 24, 21, 19, 18, 20, 23, 25, 23, 20, 18, 19, 22, 25, 24, 21, 19, 18, 20, 23, 25, 24, 21, 19, 18, 20, 23, 25, 23, 20, 18, 19, 22, 25, 24, 21, 19, 18, 20, 23, 25, 24, 21, 19],
  [9, 11, 12, 11, 10, 8, 8, 10, 12, 12, 11, 10, 8, 8, 9, 11, 12, 11, 10, 8, 8, 9, 11, 12, 11, 9, 8, 9, 11, 12, 12, 11, 9, 8, 9, 11, 12, 11, 10, 8, 8, 9, 11, 12, 11, 9, 8, 9, 11, 12, 12, 11, 9, 8, 9, 11, 12, 11, 10, 8],
];

function StackedAreaChart() {
  const W = 800;
  const H = 200;
  const colors = ["var(--accent)", "var(--info)", "var(--violet)", "var(--warn)"];
  const N = SERIES_SEED[0].length;
  const stacked: number[][] = SERIES_SEED.map(() => Array(N).fill(0));
  for (let i = 0; i < N; i++) {
    let acc = 0;
    for (let j = 0; j < SERIES_SEED.length; j++) {
      acc += SERIES_SEED[j][i];
      stacked[j][i] = acc;
    }
  }
  const max = Math.max(...stacked[stacked.length - 1]);
  const x = (i: number) => (i / (N - 1)) * W;
  const y = (v: number) => H - (v / max) * (H - 12) - 6;

  return (
    <svg viewBox={`0 0 ${W} ${H + 30}`} style={{ width: "100%", height: 240 }}>
      {[0.25, 0.5, 0.75, 1].map((p, i) => (
        <line key={i} x1="0" y1={y(max * p)} x2={W} y2={y(max * p)} stroke="var(--line)" strokeDasharray="3 3" />
      ))}
      {[...SERIES_SEED].reverse().map((_, ri) => {
        const i = SERIES_SEED.length - 1 - ri;
        const top = stacked[i];
        const bot = i === 0 ? Array(N).fill(0) : stacked[i - 1];
        const d =
          top.map((v, k) => `${k === 0 ? "M" : "L"} ${x(k)},${y(v)}`).join(" ") +
          " " +
          bot.map((_, k) => `L ${x(N - 1 - k)},${y(bot[N - 1 - k])}`).join(" ") +
          " Z";
        return <path key={i} d={d} fill={colors[i]} opacity="0.5" />;
      })}
      <path
        d={stacked[stacked.length - 1].map((v, i) => `${i === 0 ? "M" : "L"} ${x(i)},${y(v)}`).join(" ")}
        stroke="var(--accent)"
        strokeWidth="1.4"
        fill="none"
      />
      {[0, 15, 30, 45, 59].map((i, ix) => (
        <text
          key={i}
          x={x(i)}
          y={H + 16}
          fontSize="10"
          fontFamily="var(--font-mono)"
          fill="var(--fg-faint)"
          textAnchor={ix === 0 ? "start" : ix === 4 ? "end" : "middle"}
        >
          {["−24h","−18h","−12h","−6h","now"][ix]}
        </text>
      ))}
    </svg>
  );
}

function DashKeys() {
  const keys = [
    { name: "production-server", value: "sk_live_••••••••••••3afc", env: "production", created: "2025-11-04", lastUsed: "2m ago", scopes: ["rag","vector","workflows"], revoked: false },
    { name: "ci-pipeline", value: "sk_live_••••••••••••9b21", env: "production", created: "2025-09-12", lastUsed: "1h ago", scopes: ["workflows","queue"], revoked: false },
    { name: "staging-server", value: "sk_test_••••••••••••8e44", env: "staging", created: "2025-08-22", lastUsed: "3h ago", scopes: ["*"], revoked: false },
    { name: "alex@acme dev", value: "sk_test_••••••••••••2d77", env: "staging", created: "2025-07-08", lastUsed: "2d ago", scopes: ["rag","vector"], revoked: false },
    { name: "deprecated-old-key", value: "sk_test_••••••••••••11ee", env: "staging", created: "2025-03-14", lastUsed: "32d ago", scopes: ["*"], revoked: true },
  ];

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 24 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Authentication
          </div>
          <h1 style={{ fontSize: 32, letterSpacing: "-0.03em", marginTop: 6 }}>API keys</h1>
          <p style={{ color: "var(--fg-mute)", fontSize: 14, marginTop: 8, maxWidth: 600 }}>
            Server-side keys for accessing the Sayonara API. Scope them tightly. Rotate quarterly. Never embed in client code.
          </p>
        </div>
        <button className="btn primary">
          <Icon name="plus" size={12} /> New key
        </button>
      </div>

      <div className="card" style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "180px 1fr 100px 100px 130px 1fr 80px",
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
          <span>Name</span>
          <span>Token</span>
          <span>Env</span>
          <span>Created</span>
          <span>Last used</span>
          <span>Scopes</span>
          <span></span>
        </div>
        {keys.map((k, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr 100px 100px 130px 1fr 80px",
              gap: 16,
              padding: "12px 18px",
              borderBottom: i < keys.length - 1 ? "1px solid var(--line)" : "none",
              fontSize: 13,
              alignItems: "center",
              opacity: k.revoked ? 0.5 : 1,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Icon name="key" size={13} color={k.revoked ? "var(--fg-faint)" : "var(--accent)"} />
              <span style={{ fontWeight: 500 }}>{k.name}</span>
              {k.revoked && <span className="tag" style={{ fontSize: 9 }}>revoked</span>}
            </span>
            <span className="mono" style={{ fontSize: 12, color: "var(--fg-2)" }}>{k.value}</span>
            <span>
              <span className={`tag ${k.env === "production" ? "accent" : ""}`} style={{ fontSize: 10 }}>{k.env}</span>
            </span>
            <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{k.created}</span>
            <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{k.lastUsed}</span>
            <span style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
              {k.scopes.map((s) => (
                <span key={s} className="tag" style={{ fontSize: 9 }}>{s}</span>
              ))}
            </span>
            <span style={{ display: "flex", gap: 4, justifyContent: "flex-end" }}>
              <button className="btn ghost sm" style={{ padding: "2px 6px" }}>
                <Icon name="copy" size={11} />
              </button>
              <button className="btn ghost sm" style={{ padding: "2px 6px", color: "var(--err)" }}>
                <Icon name="close" size={11} />
              </button>
            </span>
          </div>
        ))}
      </div>

      <div
        className="card"
        style={{
          padding: 16,
          marginTop: 20,
          display: "flex",
          gap: 12,
          alignItems: "flex-start",
          borderLeft: "2px solid var(--warn)",
        }}
      >
        <Icon name="bell" size={16} color="var(--warn)" />
        <div>
          <div style={{ fontWeight: 500, fontSize: 13 }}>
            Rotate the key <span className="mono">production-server</span>
          </div>
          <div style={{ color: "var(--fg-mute)", fontSize: 12, marginTop: 2 }}>
            It was created 196 days ago. Sayonara recommends rotating every 90.
          </div>
        </div>
        <button className="btn sm" style={{ marginLeft: "auto" }}>
          Rotate now
        </button>
      </div>
    </div>
  );
}

function DashUsage() {
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
          Analytics
        </div>
        <h1 style={{ fontSize: 32, letterSpacing: "-0.03em", marginTop: 6 }}>Usage</h1>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 22 }}>
        {[
          { l: "Invocations · this month", v: "62,418 / 100k", pct: 62 },
          { l: "Tokens · this month", v: "8.42M / 20M", pct: 42 },
          { l: "Storage · vector", v: "4.2 GB / 10 GB", pct: 42 },
        ].map((s) => (
          <div key={s.l} className="card" style={{ padding: 18 }}>
            <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {s.l}
            </div>
            <div className="mono" style={{ fontSize: 22, fontWeight: 500, marginTop: 6 }}>{s.v}</div>
            <div style={{ marginTop: 12, height: 4, background: "var(--bg-3)", borderRadius: 2, overflow: "hidden" }}>
              <div
                style={{
                  width: s.pct + "%",
                  height: "100%",
                  background: s.pct > 80 ? "var(--warn)" : "var(--accent)",
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: 20, marginBottom: 14 }}>
        <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 16 }}>
          Cost breakdown · last 30 days
        </div>
        {[
          { name: "rag-pipeline", calls: "24.8k", cost: 62.40, pct: 42 },
          { name: "vector-search", calls: "18.2k", cost: 38.20, pct: 26 },
          { name: "workflows", calls: "8.9k", cost: 22.10, pct: 15 },
          { name: "queue", calls: "7.2k", cost: 14.80, pct: 10 },
          { name: "auth", calls: "4.1k", cost: 6.20, pct: 4 },
          { name: "observability", calls: "62k", cost: 4.70, pct: 3 },
        ].map((r, i) => (
          <div key={r.name} style={{ padding: "10px 0", borderBottom: i < 5 ? "1px dashed var(--line)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 6 }}>
              <span className="mono" style={{ fontSize: 13, color: "var(--fg-2)", width: 160 }}>{r.name}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{r.calls} calls</span>
              <span style={{ flex: 1 }}></span>
              <span className="mono" style={{ fontSize: 13, color: "var(--fg)" }}>${r.cost.toFixed(2)}</span>
              <span className="mono" style={{ fontSize: 11, color: "var(--fg-faint)", marginLeft: 8, width: 36, textAlign: "right" }}>{r.pct}%</span>
            </div>
            <div style={{ height: 4, background: "var(--bg-3)", borderRadius: 2, overflow: "hidden" }}>
              <div style={{ width: r.pct + "%", height: "100%", background: "var(--accent)", opacity: 0.6 }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

type LogEntry = { level: string; span: string; msg: string; meta: string; ts: string; id: number };

const LOG_TEMPLATES = [
  { level: "info", span: "rag.query", msg: "retrieved 8 chunks", meta: "score=0.92 dur=42ms" },
  { level: "info", span: "rag.query", msg: "generated response", meta: "tokens=184 dur=238ms" },
  { level: "info", span: "vector.search", msg: "hnsw search complete", meta: "k=8 candidates=24820" },
  { level: "warn", span: "cache.miss", msg: "semantic cache miss", meta: "similarity=0.78 threshold=0.92" },
  { level: "info", span: "auth.signin", msg: "user signed in via github", meta: "user_id=usr_2hA9..." },
  { level: "info", span: "workflow.run", msg: "task completed", meta: "name=send-email duration=1.2s" },
  { level: "error", span: "queue.worker", msg: "job failed after 3 retries", meta: "job_id=jb_4Xa2 reason=timeout" },
  { level: "warn", span: "rate.limit", msg: "user approaching limit", meta: "used=92/100 reset=14m" },
  { level: "info", span: "ingest.notion", msg: "synced page batch", meta: "pages=24 dur=4.2s" },
  { level: "info", span: "rag.query", msg: "rerank applied", meta: "model=cohere/rerank-3 dur=72ms" },
  { level: "error", span: "llm.call", msg: "rate limit from provider", meta: "provider=openai retry_in=8s" },
  { level: "info", span: "embed.create", msg: "embedded batch", meta: "n=16 dim=1536 dur=38ms" },
];

const makeLog = (i: number): LogEntry => {
  const t = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
  const now = new Date();
  const ts = now.toISOString().split("T")[1].slice(0, 12);
  return { ...t, ts: now.toISOString().slice(0, 10) + " " + ts, id: i };
};

function DashLogs() {
  const [autoscroll, setAutoscroll] = useState(true);
  const [filter, setFilter] = useState("");
  const [level, setLevel] = useState<"all" | "info" | "warn" | "error">("all");
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLogs(Array.from({ length: 60 }, (_, i) => makeLog(i)));
  }, []);

  useEffect(() => {
    if (!autoscroll) return;
    const t = setInterval(() => {
      setLogs((L) => [...L, makeLog(L.length)].slice(-200));
    }, 1500 + Math.random() * 1200);
    return () => clearInterval(t);
  }, [autoscroll]);

  useEffect(() => {
    if (autoscroll && ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [logs, autoscroll]);

  const filtered = logs.filter((l) => {
    if (level !== "all" && l.level !== level) return false;
    if (filter && !l.msg.toLowerCase().includes(filter.toLowerCase()) && !l.span.includes(filter)) return false;
    return true;
  });

  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 18 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
            Observability
          </div>
          <h1 style={{ fontSize: 32, letterSpacing: "-0.03em", marginTop: 6 }}>Logs</h1>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--fg-mute)" }}>
            <input type="checkbox" checked={autoscroll} onChange={(e) => setAutoscroll(e.target.checked)} />
            <span>auto-scroll</span>
          </label>
          <button className="btn sm"><Icon name="download" size={11} /> Export</button>
        </div>
      </div>

      <div className="card" style={{ padding: "8px 12px", marginBottom: 8, display: "flex", alignItems: "center", gap: 10 }}>
        <Icon name="filter" size={12} color="var(--fg-mute)" />
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="span:rag.query level:error user_id:..."
          style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "var(--fg)", fontSize: 12, fontFamily: "var(--font-mono)" }}
        />
        <div style={{ display: "flex", gap: 2, padding: 2, background: "var(--bg-2)", borderRadius: 5 }}>
          {(["all","info","warn","error"] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className="mono"
              style={{
                padding: "3px 8px",
                borderRadius: 3,
                border: "none",
                background: level === l ? "var(--bg-3)" : "transparent",
                color: level === l ? "var(--fg)" : "var(--fg-mute)",
                fontSize: 11,
              }}
            >
              {l}
            </button>
          ))}
        </div>
        <span className="live-dot"></span>
        <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>live</span>
      </div>

      <div
        ref={ref}
        className="card"
        style={{ padding: "12px 0", height: 540, overflowY: "auto", fontFamily: "var(--font-mono)", fontSize: 12 }}
      >
        {filtered.map((l, i) => (
          <div
            key={i}
            style={{
              display: "grid",
              gridTemplateColumns: "150px 70px 200px 1fr",
              gap: 14,
              padding: "3px 16px",
              borderBottom: "1px dashed transparent",
              color: "var(--fg-2)",
            }}
          >
            <span style={{ color: "var(--fg-faint)" }}>{l.ts}</span>
            <span
              style={{
                color:
                  l.level === "error"
                    ? "var(--err)"
                    : l.level === "warn"
                    ? "var(--warn)"
                    : l.level === "info"
                    ? "var(--info)"
                    : "var(--fg-mute)",
                textTransform: "uppercase",
                fontSize: 10,
                letterSpacing: "0.06em",
                alignSelf: "center",
                padding: "1px 6px",
                borderRadius: 3,
                background:
                  l.level === "error"
                    ? "rgba(248,113,113,0.10)"
                    : l.level === "warn"
                    ? "rgba(251,146,60,0.10)"
                    : "transparent",
                border: l.level === "error" ? "1px solid rgba(248,113,113,0.3)" : "none",
                width: "fit-content",
              }}
            >
              {l.level}
            </span>
            <span style={{ color: "var(--accent)" }}>{l.span}</span>
            <span>
              {l.msg} <span style={{ color: "var(--fg-faint)" }}>{l.meta}</span>
            </span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 16, marginTop: 12, color: "var(--fg-mute)", fontSize: 12, fontFamily: "var(--font-mono)" }}>
        <span>{filtered.length} events</span>
        <span>·</span>
        <span style={{ color: "var(--err)" }}>{filtered.filter((l) => l.level === "error").length} errors</span>
        <span style={{ color: "var(--warn)" }}>{filtered.filter((l) => l.level === "warn").length} warns</span>
        <span>{filtered.filter((l) => l.level === "info").length} infos</span>
        <span style={{ marginLeft: "auto" }}>retention: 30d</span>
      </div>
    </div>
  );
}

function DashPlaceholder({ section }: { section: string }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
        Dashboard
      </div>
      <h1 style={{ fontSize: 32, letterSpacing: "-0.03em", marginTop: 6, textTransform: "capitalize" }}>{section}</h1>
      <div className="card" style={{ padding: 64, marginTop: 24, textAlign: "center", color: "var(--fg-mute)" }}>
        <div
          style={{
            width: 48,
            height: 48,
            margin: "0 auto 16px",
            borderRadius: 12,
            background: "var(--bg-2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Icon name="settings" size={22} color="var(--fg-faint)" />
        </div>
        <div style={{ fontSize: 14, color: "var(--fg-2)" }}>This section&apos;s UI is in flight.</div>
        <div className="mono" style={{ fontSize: 12, marginTop: 6 }}>
          Tab through Overview / API keys / Usage / Logs to see live screens.
        </div>
      </div>
    </div>
  );
}
