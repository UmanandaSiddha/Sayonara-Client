"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Icon from "@/components/Icon";
import type { IconName } from "@/types/icons";

type WfNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: "trigger" | "primitive" | "branch" | "respond";
  title: string;
  subtitle: string;
  icon: IconName;
  color: string;
};

const NODES: WfNode[] = [
  { id: "trigger", x: 60,  y: 200, w: 180, h: 80, kind: "trigger",   title: "On HTTP request", subtitle: "POST /api/ask",          icon: "plug",     color: "var(--info)" },
  { id: "auth",    x: 300, y: 200, w: 180, h: 80, kind: "primitive", title: "auth.verify",     subtitle: "JWT, scoped tenant",     icon: "lock",     color: "var(--violet)" },
  { id: "rate",    x: 540, y: 80,  w: 180, h: 70, kind: "primitive", title: "rate.limit",      subtitle: "100/min per user",       icon: "shield",   color: "var(--warn)" },
  { id: "cache",   x: 540, y: 200, w: 180, h: 80, kind: "primitive", title: "semantic-cache",  subtitle: "lookup, sim ≥ 0.92",     icon: "bolt",     color: "var(--accent)" },
  { id: "branch",  x: 540, y: 320, w: 180, h: 70, kind: "branch",    title: "Cache hit?",      subtitle: "if/else",                icon: "branch",   color: "var(--fg-mute)" },

  { id: "embed",        x: 800, y: 100, w: 180, h: 80, kind: "primitive", title: "embed.create",   subtitle: "openai/3-small · 1536d", icon: "spark",  color: "var(--violet)" },
  { id: "rag-retrieve", x: 800, y: 220, w: 180, h: 80, kind: "primitive", title: "vector-search",  subtitle: "pgvector · top-k=8",     icon: "db",     color: "var(--accent)" },
  { id: "rerank",       x: 800, y: 340, w: 180, h: 80, kind: "primitive", title: "rerank.cohere",  subtitle: "rerank-3",               icon: "filter", color: "var(--warn)" },

  { id: "llm",     x: 1060, y: 220, w: 200, h: 100, kind: "primitive", title: "llm.stream", subtitle: "claude-haiku-4.5\nstream=true", icon: "ai", color: "var(--violet)" },
  { id: "respond", x: 1320, y: 220, w: 180, h: 80,  kind: "respond",   title: "Respond",    subtitle: "200 OK · SSE",                  icon: "arrowR", color: "var(--info)" },
];

const EDGES: [string, string, string?][] = [
  ["trigger","auth"],["auth","rate"],["auth","cache"],["cache","branch"],
  ["branch","embed","miss"], ["branch","respond","hit"],
  ["embed","rag-retrieve"],["rag-retrieve","rerank"],["rerank","llm"],
  ["rate","llm"],
  ["llm","respond"],
];

const RUN_ORDER = ["trigger","auth","rate","cache","branch","embed","rag-retrieve","rerank","llm","respond"];

const CANVAS_W = 1560;
const CANVAS_H = 540;

export default function WorkflowPage() {
  const [selected, setSelected] = useState<string>("rag-retrieve");
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(-1);

  const canvasRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth - 32;
      const h = el.clientHeight - 100;
      const s = Math.min(w / CANVAS_W, h / CANVAS_H, 1);
      setScale(Math.max(s, 0.4));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const run = () => {
    setRunning(true);
    setTick(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setTick(i);
      if (i >= RUN_ORDER.length) {
        clearInterval(id);
        setTimeout(() => {
          setRunning(false);
          setTick(-1);
        }, 1200);
      }
    }, 380);
  };

  return (
    <div
      data-screen-label="Workflow Builder"
      style={{ display: "grid", gridTemplateColumns: "240px 1fr 320px", height: "calc(100vh - 60px)" }}
    >
      <aside style={{ borderRight: "1px solid var(--line)", padding: "20px 0", background: "var(--bg-0)", overflowY: "auto" }}>
        <div style={{ padding: "0 16px 16px" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
            Workflow
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
            <span style={{ width: 24, height: 24, borderRadius: 5, background: "linear-gradient(135deg, var(--accent), var(--violet))" }}></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>ask-with-rag</div>
              <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)" }}>v3 · published 2d ago</div>
            </div>
          </div>
        </div>
        <div style={{ height: 1, background: "var(--line)" }}></div>

        <div style={{ padding: "16px" }}>
          <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
            Nodes
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {([
              { name: "trigger.http", icon: "plug",     cat: "Triggers" },
              { name: "trigger.cron", icon: "refresh",  cat: "Triggers" },
              { name: "trigger.event", icon: "bolt",    cat: "Triggers" },
              { name: "rag-pipeline",  icon: "spark",   cat: "AI" },
              { name: "vector-search", icon: "db",      cat: "AI" },
              { name: "llm.call",      icon: "ai",      cat: "AI" },
              { name: "embed.create",  icon: "spark",   cat: "AI" },
              { name: "rerank",        icon: "filter",  cat: "AI" },
              { name: "auth.verify",   icon: "lock",    cat: "Auth" },
              { name: "rate.limit",    icon: "shield",  cat: "Infra" },
              { name: "semantic-cache", icon: "bolt",   cat: "Infra" },
              { name: "queue.enqueue", icon: "queue",   cat: "Infra" },
              { name: "if/else",       icon: "branch",  cat: "Logic" },
              { name: "parallel",      icon: "layers",  cat: "Logic" },
              { name: "wait",          icon: "refresh", cat: "Logic" },
              { name: "respond",       icon: "arrowR",  cat: "Output" },
            ] as { name: string; icon: IconName; cat: string }[]).map((n, i, arr) => {
              const showCat = i === 0 || arr[i - 1].cat !== n.cat;
              return (
                <Fragment key={n.name}>
                  {showCat && (
                    <div
                      className="mono"
                      style={{
                        fontSize: 9,
                        color: "var(--fg-faint)",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                        padding: "8px 6px 2px",
                      }}
                    >
                      {n.cat}
                    </div>
                  )}
                  <div
                    draggable
                    className="card hover"
                    style={{ display: "flex", alignItems: "center", gap: 9, padding: "6px 10px", cursor: "grab", fontSize: 12.5 }}
                  >
                    <Icon name={n.icon} size={12} color="var(--fg-mute)" />
                    <span className="mono">{n.name}</span>
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </aside>

      <div ref={canvasRef} style={{ position: "relative", overflow: "hidden", background: "var(--bg-1)" }}>
        <div style={{ position: "absolute", top: 14, left: 14, zIndex: 10, display: "flex", gap: 8, alignItems: "center" }}>
          <div className="card" style={{ display: "flex", padding: 3 }}>
            <button className="btn ghost sm" style={{ padding: "3px 6px", background: "var(--bg-3)" }}>
              <Icon name="arrowUpR" size={11} />
            </button>
            <button className="btn ghost sm" style={{ padding: "3px 6px" }}><Icon name="plus" size={11} /></button>
            <button className="btn ghost sm" style={{ padding: "3px 6px" }}><Icon name="minus" size={11} /></button>
          </div>
          <div
            className="mono"
            style={{
              padding: "5px 10px",
              border: "1px solid var(--line)",
              background: "var(--bg-2)",
              borderRadius: 6,
              fontSize: 11,
              color: "var(--fg-mute)",
            }}
          >
            {Math.round(scale * 100)}% · canvas
          </div>
        </div>

        <div style={{ position: "absolute", top: 14, right: 14, zIndex: 10, display: "flex", gap: 8 }}>
          <button className="btn sm"><Icon name="eye" size={11} /> Preview</button>
          <button className="btn sm"><Icon name="code" size={11} /> View as code</button>
          <button onClick={run} disabled={running} className="btn primary sm">
            <Icon name="play" size={11} /> {running ? "Running…" : "Run"}
          </button>
          <button className="btn sm"><Icon name="cloud" size={11} /> Deploy</button>
        </div>

        <div className="dot-bg" style={{ position: "absolute", inset: 0, opacity: 0.45 }}></div>

        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 60,
            width: CANVAS_W,
            height: CANVAS_H,
            transform: `translateX(-50%) scale(${scale})`,
            transformOrigin: "top center",
          }}
        >
          <svg viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`} width={CANVAS_W} height={CANVAS_H} style={{ position: "absolute", inset: 0 }}>
            <defs>
              <marker id="wfarrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 Z" fill="var(--accent)" />
              </marker>
              <marker id="wfarrow-mute" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0,0 L10,5 L0,10 Z" fill="var(--line-3)" />
              </marker>
            </defs>
            {EDGES.map(([a, b, label], i) => {
              const A = NODES.find((n) => n.id === a)!;
              const B = NODES.find((n) => n.id === b)!;
              const x1 = A.x + A.w;
              const y1 = A.y + A.h / 2;
              const x2 = B.x;
              const y2 = B.y + B.h / 2;
              const cx1 = x1 + 70;
              const cx2 = x2 - 70;
              const path = `M${x1},${y1} C${cx1},${y1} ${cx2},${y2} ${x2},${y2}`;
              const aIdx = RUN_ORDER.indexOf(a);
              const bIdx = RUN_ORDER.indexOf(b);
              const active = running && tick >= aIdx && tick <= bIdx;
              const passed = running && tick > bIdx;
              return (
                <g key={i}>
                  <path
                    d={path}
                    stroke={passed ? "var(--accent)" : active ? "var(--accent)" : "var(--line-3)"}
                    strokeWidth={passed || active ? 1.6 : 1}
                    fill="none"
                    markerEnd={passed || active ? "url(#wfarrow)" : "url(#wfarrow-mute)"}
                  />
                  {active && (
                    <circle r="4" fill="var(--accent)" style={{ filter: "drop-shadow(0 0 4px var(--accent))" }}>
                      <animateMotion dur="0.6s" repeatCount="indefinite" path={path} />
                    </circle>
                  )}
                  {label && (
                    <g>
                      <rect x={(x1 + x2) / 2 - 16} y={(y1 + y2) / 2 - 8} width="32" height="16" rx="3" fill="var(--bg-2)" stroke="var(--line-2)" />
                      <text
                        x={(x1 + x2) / 2}
                        y={(y1 + y2) / 2 + 3}
                        textAnchor="middle"
                        fontFamily="var(--font-mono)"
                        fontSize="9"
                        fill={label === "hit" ? "var(--accent)" : "var(--warn)"}
                      >
                        {label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>

          <div style={{ position: "absolute", inset: 0, width: CANVAS_W, height: CANVAS_H }}>
            {NODES.map((n) => {
              const idx = RUN_ORDER.indexOf(n.id);
              const passed = running && tick > idx;
              const active = running && tick === idx;
              return (
                <div
                  key={n.id}
                  onClick={() => setSelected(n.id)}
                  style={{
                    position: "absolute",
                    left: n.x,
                    top: n.y,
                    width: n.w,
                    height: n.h,
                    background: selected === n.id ? "var(--bg-3)" : "var(--bg-2)",
                    border: "1px solid " + (selected === n.id ? n.color : active ? "var(--accent)" : "var(--line-2)"),
                    borderRadius: 10,
                    padding: 10,
                    cursor: "pointer",
                    boxShadow: active
                      ? "0 0 0 1px var(--accent), 0 0 24px var(--accent-glow-strong)"
                      : selected === n.id
                      ? "0 0 0 1px " + n.color
                      : "none",
                    transition: "all 0.15s",
                    transform: "scale(" + (active ? 1.02 : 1) + ")",
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      left: -4,
                      top: "50%",
                      marginTop: -4,
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--bg-3)",
                      border: "1.5px solid var(--line-3)",
                    }}
                  ></span>
                  <span
                    style={{
                      position: "absolute",
                      right: -4,
                      top: "50%",
                      marginTop: -4,
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "var(--bg-3)",
                      border: "1.5px solid var(--line-3)",
                    }}
                  ></span>

                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 5,
                        background: "var(--bg-1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: n.color,
                        border: "1px solid var(--line)",
                      }}
                    >
                      <Icon name={n.icon} size={11} />
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        className="mono"
                        style={{
                          fontSize: 12,
                          color: "var(--fg)",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {n.title}
                      </div>
                    </div>
                    {passed && <Icon name="check" size={11} color="var(--accent)" />}
                    {active && <span className="live-dot" style={{ width: 6, height: 6 }}></span>}
                  </div>
                  <div
                    className="mono"
                    style={{ fontSize: 10.5, color: "var(--fg-mute)", marginTop: 6, whiteSpace: "pre-line", lineHeight: 1.4 }}
                  >
                    {n.subtitle}
                  </div>
                  {(active || passed) && (
                    <div className="mono" style={{ position: "absolute", bottom: -16, right: 0, fontSize: 9, color: "var(--fg-faint)" }}>
                      {passed ? `${100 + idx * 30}ms` : "running"}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 14,
            right: 14,
            bottom: 14,
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "8px 14px",
            background: "var(--bg-2)",
            border: "1px solid var(--line-2)",
            borderRadius: 8,
            fontFamily: "var(--font-mono)",
            fontSize: 11,
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fg-mute)" }}>
            <span className={running ? "live-dot" : "dot"} style={{ background: running ? "var(--accent)" : "var(--fg-faint)" }}></span>
            {running ? "Running — step " + (tick + 1) + " / " + RUN_ORDER.length : "Last run: 14m ago · 412ms · ok"}
          </span>
          <span style={{ color: "var(--fg-faint)" }}>·</span>
          <span style={{ color: "var(--fg-mute)" }}>{NODES.length} nodes · {EDGES.length} edges</span>
          <span style={{ color: "var(--fg-faint)" }}>·</span>
          <span style={{ color: "var(--fg-mute)" }}>auto-saved 12s ago</span>
          <span style={{ flex: 1 }}></span>
          <button className="btn ghost sm" style={{ padding: "2px 8px" }}>
            <Icon name="terminal" size={10} /> Open logs
          </button>
        </div>
      </div>

      <aside style={{ borderLeft: "1px solid var(--line)", background: "var(--bg-0)", padding: 20, overflowY: "auto" }}>
        {selected ? <NodeProperties node={NODES.find((n) => n.id === selected)!} /> : <div style={{ color: "var(--fg-faint)", fontSize: 13 }}>Select a node</div>}
      </aside>
    </div>
  );
}

function NodeProperties({ node }: { node: WfNode }) {
  return (
    <div>
      <div className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
        Node properties
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
        <span
          style={{
            width: 30,
            height: 30,
            borderRadius: 7,
            background: "var(--bg-2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: node.color,
            border: "1px solid var(--line)",
          }}
        >
          <Icon name={node.icon} size={14} />
        </span>
        <div>
          <div className="mono" style={{ fontSize: 14 }}>{node.title}</div>
          <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)" }}>{node.id}</div>
        </div>
      </div>

      <div style={{ height: 1, background: "var(--line)", margin: "16px 0" }}></div>

      <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
        Inputs
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {(node.id === "rag-retrieve"
          ? ([
              ["store", "pgvector", "VectorStore"],
              ["query", "{{ embed.output }}", "vector"],
              ["topK", "8", "number"],
              ["filter", "tenant_id = {{ auth.userId }}", "string"],
            ] as [string, string, string][])
          : node.id === "llm"
          ? ([
              ["model", "claude-haiku-4.5", "string"],
              ["messages", "{{ rerank.output }}", "Message[]"],
              ["stream", "true", "boolean"],
              ["temperature", "0.3", "number"],
            ] as [string, string, string][])
          : ([
              ["input", "previous.output", "any"],
              ["timeout", "30s", "duration"],
            ] as [string, string, string][])
        ).map(([k, v, t]) => (
          <div key={k}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span className="mono" style={{ fontSize: 12, color: "var(--accent)" }}>{k}</span>
              <span className="mono" style={{ fontSize: 10, color: "var(--fg-faint)" }}>{t}</span>
            </div>
            <div
              className="mono"
              style={{
                marginTop: 4,
                padding: "5px 8px",
                background: "var(--bg-2)",
                border: "1px solid var(--line)",
                borderRadius: 5,
                fontSize: 11,
                color: "var(--fg-2)",
              }}
            >
              {v}
            </div>
          </div>
        ))}
      </div>

      <div style={{ height: 1, background: "var(--line)", margin: "16px 0" }}></div>

      <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
        Last execution
      </div>
      <div className="card" style={{ padding: 12, fontSize: 12, background: "var(--bg-1)" }}>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <span style={{ color: "var(--fg-mute)" }}>Duration</span>
          <span className="mono" style={{ color: "var(--accent)" }}>42ms</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ color: "var(--fg-mute)" }}>Status</span>
          <span className="mono" style={{ color: "var(--accent)" }}>200 ok</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ color: "var(--fg-mute)" }}>Memory</span>
          <span className="mono">12.4 MB</span>
        </div>
      </div>

      <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 16, marginBottom: 10 }}>
        Retry policy
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {([
          ["Max attempts", "3"],
          ["Backoff", "exponential"],
          ["Timeout", "30s"],
          ["On failure", "DLQ"],
        ] as [string, string][]).map(([k, v]) => (
          <div
            key={k}
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              paddingBottom: 6,
              borderBottom: "1px dashed var(--line)",
            }}
          >
            <span style={{ color: "var(--fg-mute)" }}>{k}</span>
            <span className="mono" style={{ color: "var(--fg)" }}>{v}</span>
          </div>
        ))}
      </div>

      <button className="btn primary" style={{ width: "100%", justifyContent: "center", marginTop: 18 }}>
        <Icon name="play" size={11} /> Test this step
      </button>
    </div>
  );
}
