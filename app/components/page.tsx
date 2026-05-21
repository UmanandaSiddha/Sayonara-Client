"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Section from "@/components/Section";
import Icon from "@/components/Icon";
import {
  COMPONENTS,
  CATEGORIES,
  RUNTIMES,
  CATEGORY_ICONS,
  type ComponentEntry,
  type ComponentRuntime,
  type ComponentStatus,
} from "@/lib/components-data";

const UPDATED_ORDER = ["today","1d ago","2d ago","3d ago","4d ago","5d ago","6d ago","1w ago","2w ago"];

export default function ComponentsLibraryPage() {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [runtime, setRuntime] = useState<Set<ComponentRuntime>>(new Set());
  const [statusFilter, setStatusFilter] = useState<Set<ComponentStatus>>(new Set());
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<"popular" | "name" | "updated">("popular");
  const [q, setQ] = useState("");

  const toggle = <T,>(set: Set<T>, val: T, setter: (next: Set<T>) => void) => {
    const next = new Set(set);
    if (next.has(val)) next.delete(val); else next.add(val);
    setter(next);
  };

  const filtered = useMemo(() => {
    const ql = q.toLowerCase();
    return COMPONENTS.filter((c) => {
      if (cat !== "All" && c.cat !== cat) return false;
      if (runtime.size > 0 && !c.runtime.some((r) => runtime.has(r))) return false;
      if (statusFilter.size > 0 && !statusFilter.has(c.status)) return false;
      if (
        ql &&
        !c.name.includes(ql) &&
        !c.desc.toLowerCase().includes(ql) &&
        !c.tags.some((t) => t.includes(ql))
      )
        return false;
      return true;
    }).sort((a, b) => {
      if (sort === "popular") return b.popularity - a.popularity;
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "updated") return UPDATED_ORDER.indexOf(a.updated) - UPDATED_ORDER.indexOf(b.updated);
      return 0;
    });
  }, [cat, runtime, statusFilter, sort, q]);

  return (
    <div data-screen-label="Components Library">
      <section style={{ borderBottom: "1px solid var(--line)", position: "relative", overflow: "hidden" }}>
        <span className="glow-halo" style={{ width: 500, height: 300, background: "var(--accent)", top: -120, left: "50%", transform: "translateX(-50%)", opacity: 0.1 }}></span>
        <Section style={{ padding: "56px 28px 32px", position: "relative" }}>
          <div className="section-label">Library · v0.42.1</div>
          <h1 style={{ fontSize: 56, marginTop: 14, letterSpacing: "-0.04em" }}>Components.</h1>
          <p style={{ color: "var(--fg-mute)", fontSize: 17, marginTop: 12, maxWidth: 620 }}>
            84 production-ready primitives. Filter by category, runtime, or stability. Install any with one command.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 32 }}>
            <div style={{ position: "relative", flex: 1, maxWidth: 480 }}>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search components, tags, descriptions…"
                style={{
                  width: "100%",
                  padding: "10px 14px 10px 38px",
                  background: "var(--bg-1)",
                  border: "1px solid var(--line)",
                  borderRadius: 8,
                  color: "var(--fg)",
                  fontSize: 13,
                  outline: "none",
                }}
              />
              <span style={{ position: "absolute", left: 14, top: 12 }}>
                <Icon name="search" size={14} color="var(--fg-mute)" />
              </span>
            </div>
            <span className="mono" style={{ color: "var(--fg-faint)", fontSize: 12 }}>
              {filtered.length} of {COMPONENTS.length} components
            </span>
          </div>
        </Section>
      </section>

      <Section style={{ padding: "32px 28px 72px", display: "grid", gridTemplateColumns: "240px 1fr", gap: 32, alignItems: "flex-start" }}>
        <aside style={{ position: "sticky", top: 80 }}>
          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
            Category
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {CATEGORIES.map((c) => {
              const count = c === "All" ? COMPONENTS.length : COMPONENTS.filter((x) => x.cat === c).length;
              const isActive = cat === c;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px 10px",
                    borderRadius: 6,
                    background: isActive ? "var(--bg-2)" : "transparent",
                    border: "none",
                    color: isActive ? "var(--fg)" : "var(--fg-mute)",
                    fontSize: 13,
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontFamily: c === "All" ? "var(--font-sans)" : "var(--font-mono)", fontSize: c === "All" ? 13 : 12 }}>{c}</span>
                  <span className="mono" style={{ color: "var(--fg-faint)", fontSize: 11 }}>{count}</span>
                </button>
              );
            })}
          </div>

          <div style={{ height: 1, background: "var(--line)", margin: "20px 0" }}></div>

          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
            Runtime
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {RUNTIMES.map((r) => (
              <label key={r} style={{ display: "flex", alignItems: "center", gap: 10, padding: "3px 4px", cursor: "pointer", fontSize: 13 }}>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    border: "1px solid " + (runtime.has(r) ? "var(--accent)" : "var(--line-3)"),
                    background: runtime.has(r) ? "var(--accent)" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {runtime.has(r) && <Icon name="check" size={9} color="#000" strokeWidth={3} />}
                </span>
                <input
                  type="checkbox"
                  checked={runtime.has(r)}
                  onChange={() => toggle(runtime, r, setRuntime)}
                  style={{ display: "none" }}
                />
                <span className="mono" style={{ fontSize: 12 }}>{r}</span>
              </label>
            ))}
          </div>

          <div style={{ height: 1, background: "var(--line)", margin: "20px 0" }}></div>

          <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 10 }}>
            Stability
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {(["stable","beta","alpha"] as ComponentStatus[]).map((s) => (
              <label key={s} style={{ display: "flex", alignItems: "center", gap: 10, padding: "3px 4px", cursor: "pointer", fontSize: 13 }}>
                <span
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 3,
                    border: "1px solid " + (statusFilter.has(s) ? "var(--accent)" : "var(--line-3)"),
                    background: statusFilter.has(s) ? "var(--accent)" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {statusFilter.has(s) && <Icon name="check" size={9} color="#000" strokeWidth={3} />}
                </span>
                <input
                  type="checkbox"
                  checked={statusFilter.has(s)}
                  onChange={() => toggle(statusFilter, s, setStatusFilter)}
                  style={{ display: "none" }}
                />
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span
                    className="dot"
                    style={{ background: s === "stable" ? "var(--accent)" : s === "beta" ? "var(--warn)" : "var(--err)" }}
                  ></span>
                  <span className="mono" style={{ fontSize: 12 }}>{s}</span>
                </span>
              </label>
            ))}
          </div>

          <div style={{ height: 1, background: "var(--line)", margin: "20px 0" }}></div>

          <button
            onClick={() => {
              setCat("All");
              setRuntime(new Set());
              setStatusFilter(new Set());
              setQ("");
            }}
            className="btn ghost sm"
            style={{ width: "100%", justifyContent: "center" }}
          >
            Reset filters
          </button>
        </aside>

        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
            <div className="mono" style={{ color: "var(--fg-mute)", fontSize: 12 }}>
              {cat !== "All" && (
                <span><span className="tag accent" style={{ fontSize: 10, marginRight: 6 }}>{cat}</span></span>
              )}
              Showing {filtered.length} primitives
            </div>
            <div style={{ flex: 1 }}></div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--fg-mute)", fontSize: 12 }}>
              <span className="mono">sort:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as typeof sort)}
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
                <option value="popular">popular</option>
                <option value="name">name</option>
                <option value="updated">recently updated</option>
              </select>
            </div>
            <div style={{ display: "flex", border: "1px solid var(--line)", borderRadius: 6, overflow: "hidden" }}>
              <button
                onClick={() => setView("grid")}
                style={{
                  padding: "5px 8px",
                  background: view === "grid" ? "var(--bg-3)" : "var(--bg-1)",
                  border: "none",
                  color: view === "grid" ? "var(--fg)" : "var(--fg-mute)",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Icon name="grid" size={13} />
              </button>
              <button
                onClick={() => setView("list")}
                style={{
                  padding: "5px 8px",
                  background: view === "list" ? "var(--bg-3)" : "var(--bg-1)",
                  border: "none",
                  color: view === "list" ? "var(--fg)" : "var(--fg-mute)",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Icon name="list" size={13} />
              </button>
            </div>
          </div>

          {view === "grid" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {filtered.map((c) => (
                <CompCard key={c.name} c={c} />
              ))}
            </div>
          ) : (
            <div style={{ border: "1px solid var(--line)", borderRadius: 10, overflow: "hidden" }}>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 80px 1fr 100px 80px 60px",
                  gap: 16,
                  padding: "10px 16px",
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
                <span>Category</span>
                <span>Description</span>
                <span>Runtime</span>
                <span>Status</span>
                <span>★</span>
              </div>
              {filtered.map((c, i) => (
                <Link
                  key={c.name}
                  href={`/components/${c.name}`}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 80px 1fr 100px 80px 60px",
                    gap: 16,
                    padding: "12px 16px",
                    borderBottom: i < filtered.length - 1 ? "1px solid var(--line)" : "none",
                    alignItems: "center",
                    cursor: "pointer",
                    fontSize: 13,
                    background: "var(--bg-1)",
                  }}
                >
                  <span>
                    <span className="mono" style={{ color: "var(--fg)" }}>{c.name}</span>{" "}
                    <span className="mono" style={{ color: "var(--fg-faint)", fontSize: 11 }}>v{c.version}</span>
                  </span>
                  <span className="tag" style={{ width: "fit-content", fontSize: 10 }}>{c.cat}</span>
                  <span style={{ color: "var(--fg-mute)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{c.desc}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{c.runtime.join(" · ")}</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span
                      className="dot"
                      style={{ background: c.status === "stable" ? "var(--accent)" : c.status === "beta" ? "var(--warn)" : "var(--err)" }}
                    ></span>
                    <span className="mono" style={{ fontSize: 11 }}>{c.status}</span>
                  </span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>{(c.popularity / 1000).toFixed(1)}k</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}

function CompCard({ c }: { c: ComponentEntry }) {
  return (
    <Link
      href={`/components/${c.name}`}
      className="card hover"
      style={{ padding: 20, cursor: "pointer", position: "relative", overflow: "hidden", display: "block", color: "inherit" }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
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
            <Icon name={CATEGORY_ICONS[c.cat]} size={14} />
          </span>
          <span className="mono" style={{ fontSize: 15, fontWeight: 500, letterSpacing: "-0.01em" }}>{c.name}</span>
        </div>
        <span className="mono" style={{ fontSize: 11, color: "var(--fg-faint)" }}>v{c.version}</span>
      </div>
      <div style={{ color: "var(--fg-mute)", fontSize: 13, marginTop: 10, minHeight: 36 }}>{c.desc}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 14 }}>
        {c.tags.map((t) => (
          <span key={t} className="tag" style={{ fontSize: 10 }}>#{t}</span>
        ))}
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          marginTop: 14,
          paddingTop: 12,
          borderTop: "1px dashed var(--line)",
          fontSize: 11.5,
          color: "var(--fg-mute)",
          fontFamily: "var(--font-mono)",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <span
            className="dot"
            style={{ background: c.status === "stable" ? "var(--accent)" : c.status === "beta" ? "var(--warn)" : "var(--err)" }}
          ></span>
          {c.status}
        </span>
        <span>·</span>
        <span>{c.runtime.join(" · ")}</span>
        <span style={{ flex: 1 }}></span>
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <Icon name="star" size={11} color="var(--fg-mute)" /> {(c.popularity / 1000).toFixed(1)}k
        </span>
      </div>
    </Link>
  );
}
