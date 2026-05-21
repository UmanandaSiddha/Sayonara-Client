"use client";

import { useState } from "react";
import Code from "./Code";
import Icon from "./Icon";

type CodeBlockProps = {
  title?: string;
  langs: Record<string, string>;
  defaultLang?: string;
  showLineNumbers?: boolean;
  copyable?: boolean;
};

export default function CodeBlock({
  title,
  langs,
  defaultLang,
  showLineNumbers = false,
  copyable = true,
}: CodeBlockProps) {
  const keys = Object.keys(langs);
  const [active, setActive] = useState<string>(defaultLang || keys[0]);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(langs[active] ?? "").catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const lk = active.toLowerCase();
  const codeLang = lk.includes("py")
    ? "py"
    : lk.includes("bash") || lk.includes("cli") || lk.includes("sh") || lk.includes("curl")
    ? "bash"
    : "ts";

  return (
    <div className="code-block">
      <div className="header">
        {title && <span style={{ marginRight: 8 }}>{title}</span>}
        <div className="tabs">
          {keys.map((k) => (
            <span
              key={k}
              className={`tab${k === active ? " active" : ""}`}
              onClick={() => setActive(k)}
            >
              {k}
            </span>
          ))}
        </div>
        <div style={{ flex: 1 }}></div>
        {copyable && (
          <button className="btn ghost sm" onClick={copy} style={{ padding: "2px 8px" }}>
            <Icon name={copied ? "check" : "copy"} size={11} />
            <span style={{ fontSize: 11 }}>{copied ? "copied" : "copy"}</span>
          </button>
        )}
      </div>
      <Code code={langs[active] ?? ""} lang={codeLang} showLineNumbers={showLineNumbers} />
    </div>
  );
}
