"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Icon from "./Icon";
import type { IconName } from "@/types/icons";

type Item = {
  group: string;
  icon: IconName;
  label: string;
  to?: string;
  desc: string;
};

const items: Item[] = [
  { group: "Pages", icon: "grid", label: "Components library", to: "/components", desc: "Browse 84 components" },
  { group: "Pages", icon: "book", label: "Documentation", to: "/docs", desc: "Full developer reference" },
  { group: "Pages", icon: "workflow", label: "Workflow builder", to: "/workflow", desc: "Visual pipeline editor" },
  { group: "Pages", icon: "chart", label: "Dashboard", to: "/dashboard", desc: "Keys, usage, logs" },
  { group: "Components", icon: "spark", label: "rag-pipeline", to: "/components/rag-pipeline", desc: "Retrieval-augmented generation primitive" },
  { group: "Components", icon: "db", label: "vector-search", to: "/components/vector-search", desc: "HNSW + IVF index, hybrid scoring" },
  { group: "Components", icon: "workflow", label: "workflow-orchestrator", to: "/components/workflows", desc: "Durable execution, retries, fan-out" },
  { group: "Components", icon: "lock", label: "auth", to: "/components/auth", desc: "OAuth, magic links, OIDC" },
  { group: "Components", icon: "queue", label: "queue", to: "/components/queue", desc: "Distributed task queue with workers" },
  { group: "Actions", icon: "bolt", label: "Install component…", desc: "npx sayonara add <name>" },
  { group: "Actions", icon: "ai", label: "Ask AI: how to add auth?", desc: "AI-powered docs" },
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onCmdk = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("open-cmdk", onCmdk as EventListener);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("open-cmdk", onCmdk as EventListener);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  const filtered = items.filter(
    (it) =>
      !q ||
      it.label.toLowerCase().includes(q.toLowerCase()) ||
      it.desc.toLowerCase().includes(q.toLowerCase())
  );

  const groups: Record<string, Item[]> = {};
  filtered.forEach((it) => {
    (groups[it.group] = groups[it.group] || []).push(it);
  });

  const close = () => setOpen(false);

  return (
    <div
      onClick={close}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        paddingTop: 120,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 620,
          maxWidth: "92vw",
          background: "var(--bg-2)",
          border: "1px solid var(--line-2)",
          borderRadius: 14,
          overflow: "hidden",
          boxShadow: "0 30px 100px rgba(0,0,0,0.6)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 18px", borderBottom: "1px solid var(--line)" }}>
          <Icon name="search" size={16} color="var(--fg-mute)" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search components, docs, or actions…"
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              color: "var(--fg)",
              fontSize: 14,
            }}
          />
          <span className="kbd">esc</span>
        </div>
        <div style={{ maxHeight: 400, overflowY: "auto", padding: 8 }}>
          {Object.keys(groups).map((g) => (
            <div key={g}>
              <div
                className="mono"
                style={{
                  fontSize: 10,
                  color: "var(--fg-faint)",
                  padding: "8px 10px 4px",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {g}
              </div>
              {groups[g].map((it, i) => (
                <div
                  key={i}
                  onClick={() => {
                    if (it.to) router.push(it.to);
                    close();
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 10px",
                    borderRadius: 8,
                    cursor: "pointer",
                  }}
                  className="cmdk-item"
                >
                  <span
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 6,
                      background: "var(--bg-3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "var(--accent)",
                    }}
                  >
                    <Icon name={it.icon} size={13} />
                  </span>
                  <div style={{ flex: 1 }}>
                    <div className="mono" style={{ fontSize: 13, color: "var(--fg)" }}>{it.label}</div>
                    <div style={{ fontSize: 11, color: "var(--fg-mute)" }}>{it.desc}</div>
                  </div>
                  <Icon name="arrowR" size={13} color="var(--fg-faint)" />
                </div>
              ))}
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: 32, textAlign: "center", color: "var(--fg-faint)" }}>No results</div>
          )}
        </div>
        <div
          style={{
            display: "flex",
            gap: 16,
            padding: "10px 16px",
            borderTop: "1px solid var(--line)",
            background: "var(--bg-1)",
            fontSize: 11,
            color: "var(--fg-faint)",
          }}
        >
          <span><span className="kbd">↑</span> <span className="kbd">↓</span> navigate</span>
          <span><span className="kbd">↵</span> select</span>
          <span style={{ marginLeft: "auto" }}>powered by Sayonara AI</span>
        </div>
      </div>
    </div>
  );
}
