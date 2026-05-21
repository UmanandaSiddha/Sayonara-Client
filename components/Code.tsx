type Lang = "ts" | "js" | "py" | "bash" | "curl" | "env";

type Token = { t: string; v: string };

export function tokenize(line: string, lang: Lang | string = "ts"): Token[] {
  const out: Token[] = [];
  const s = line;
  // line-comments
  if (lang === "py" && s.trim().startsWith("#")) return [{ t: "com", v: s }];
  if ((lang === "ts" || lang === "js") && s.trim().startsWith("//")) return [{ t: "com", v: s }];
  if (lang === "bash" && s.trim().startsWith("#")) return [{ t: "com", v: s }];

  const kws =
    lang === "py"
      ? ["import","from","async","await","def","return","class","with","as","if","else","for","in","not","None","True","False","yield","try","except","print"]
      : lang === "bash"
      ? ["npm","npx","pnpm","yarn","curl","export","cd","echo","sudo","brew","cargo","pip","uv","docker","kubectl"]
      : ["import","from","const","let","var","async","await","function","return","class","new","if","else","for","of","in","export","default","interface","type"];

  const re = /(\s+|".*?"|'.*?'|`.*?`|\/\/[^\n]*|#[^\n]*|\b\d+(?:\.\d+)?\b|[A-Za-z_]\w*|[{}()[\];:,.<>=+\-*/%&|^!?])/g;
  let m: RegExpExecArray | null;
  let last = 0;
  while ((m = re.exec(s)) !== null) {
    if (m.index > last) out.push({ t: "txt", v: s.slice(last, m.index) });
    const tok = m[0];
    if (/^\s+$/.test(tok)) out.push({ t: "txt", v: tok });
    else if (/^["'`]/.test(tok)) out.push({ t: "str", v: tok });
    else if (/^(\/\/|#)/.test(tok)) out.push({ t: "com", v: tok });
    else if (/^\d/.test(tok)) out.push({ t: "num", v: tok });
    else if (kws.includes(tok)) out.push({ t: "kw", v: tok });
    else if (/^[A-Za-z_]\w*$/.test(tok)) {
      const nxt = s[re.lastIndex];
      if (nxt === "(") out.push({ t: "fn", v: tok });
      else if (/^[A-Z]/.test(tok)) out.push({ t: "fn", v: tok });
      else out.push({ t: "id", v: tok });
    } else {
      out.push({ t: "punct", v: tok });
    }
    last = re.lastIndex;
  }
  if (last < s.length) out.push({ t: "txt", v: s.slice(last) });
  return out;
}

type CodeProps = {
  code: string;
  lang?: string;
  showLineNumbers?: boolean;
};

export default function Code({ code, lang = "ts", showLineNumbers = false }: CodeProps) {
  const lines = code.split("\n");
  return (
    <div className="body">
      {lines.map((line, i) => (
        <div key={i} style={{ display: "flex", alignItems: "flex-start" }}>
          {showLineNumbers && (
            <span style={{ width: 28, color: "var(--fg-faint)", userSelect: "none", flexShrink: 0 }}>{i + 1}</span>
          )}
          <span style={{ flex: 1 }}>
            {tokenize(line, lang).map((t, j) => (
              <span
                key={j}
                className={
                  t.t !== "txt" && t.t !== "id" && t.t !== "punct"
                    ? `tok-${t.t}`
                    : t.t === "punct"
                    ? "tok-punct"
                    : ""
                }
              >
                {t.v}
              </span>
            ))}
            {"\n"}
          </span>
        </div>
      ))}
    </div>
  );
}
