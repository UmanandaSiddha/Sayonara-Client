"use client";

import { useEffect, useState } from "react";

export type TerminalLine =
  | { kind: "cmd"; text: string; pause?: number }
  | { kind: "out"; text: string; color?: string; delay?: number };

type TerminalProps = {
  lines: TerminalLine[];
  height?: number;
};

export default function Terminal({ lines, height = 280 }: TerminalProps) {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [done, setDone] = useState<TerminalLine[]>([]);

  useEffect(() => {
    if (idx >= lines.length) return;
    const line = lines[idx];
    if (line.kind === "out") {
      const t = setTimeout(() => {
        setDone((d) => [...d, line]);
        setIdx((i) => i + 1);
      }, line.delay || 400);
      return () => clearTimeout(t);
    }
    const cmdText = line.text || "";
    if (text.length < cmdText.length) {
      const t = setTimeout(() => setText(cmdText.slice(0, text.length + 1)), 22 + Math.random() * 22);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDone((d) => [...d, line]);
      setText("");
      setIdx((i) => i + 1);
    }, line.pause || 500);
    return () => clearTimeout(t);
  }, [idx, text, lines]);

  useEffect(() => {
    if (idx >= lines.length) {
      const t = setTimeout(() => {
        setIdx(0);
        setDone([]);
        setText("");
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [idx, lines.length]);

  return (
    <div className="code-block" style={{ height, display: "flex", flexDirection: "column" }}>
      <div className="header">
        <div style={{ display: "flex", gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#3a3a3a" }}></span>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#3a3a3a" }}></span>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#3a3a3a" }}></span>
        </div>
        <span style={{ marginLeft: 8 }}>~/sayonara — zsh</span>
        <div style={{ flex: 1 }}></div>
        <span className="live-dot"></span>
        <span style={{ fontSize: 11 }}>live</span>
      </div>
      <div className="body" style={{ flex: 1, overflow: "hidden" }}>
        {done.map((l, i) => (
          <div key={i} style={{ whiteSpace: "pre-wrap" }}>
            {l.kind === "cmd" && (
              <span>
                <span style={{ color: "var(--accent)" }}>➜</span>{" "}
                <span style={{ color: "var(--info)" }}>sayonara</span> {l.text}
              </span>
            )}
            {l.kind === "out" && (
              <span style={{ color: l.color || "var(--fg-2)" }}>{l.text}</span>
            )}
          </div>
        ))}
        {idx < lines.length && lines[idx].kind === "cmd" && (
          <div>
            <span>
              <span style={{ color: "var(--accent)" }}>➜</span>{" "}
              <span style={{ color: "var(--info)" }}>sayonara</span> {text}
              <span style={{ background: "var(--accent)", color: "var(--bg-0)", padding: "0 2px" }}>▌</span>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
