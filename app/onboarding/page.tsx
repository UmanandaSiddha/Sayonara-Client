"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";
import { BrandMark } from "@/components/Logo";

type OauthState = "idle" | "redirecting" | "granting" | "success";

const STEPS = ["Sign in", "Welcome", "Project", "Primitives", "Stack", "Provisioning"];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [oauthState, setOauthState] = useState<OauthState>("idle");
  const [name, setName] = useState("");
  const [primitives, setPrimitives] = useState<Set<string>>(new Set(["rag-pipeline", "vector-search", "auth"]));
  const [stack, setStack] = useState("nextjs");
  const [provisioning, setProvisioning] = useState(false);

  const beginOAuth = () => {
    setOauthState("redirecting");
    setTimeout(() => setOauthState("granting"), 800);
    setTimeout(() => setOauthState("success"), 2200);
    setTimeout(() => setStep(1), 3000);
  };

  const finishProvision = () => {
    setStep(5);
    setProvisioning(true);
    setTimeout(() => setProvisioning(false), 3800);
  };

  return (
    <div
      data-screen-label="Onboarding"
      style={{
        minHeight: "100vh",
        background: "var(--bg-0)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <span
        className="glow-halo"
        style={{ width: 700, height: 400, background: "var(--accent)", top: -200, left: "50%", transform: "translateX(-50%)", opacity: 0.08 }}
      ></span>
      <div
        className="grid-bg"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.4,
          maskImage: "radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)",
        }}
      ></div>

      <div style={{ position: "relative", padding: "32px 28px 0", display: "flex", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {STEPS.map((s, i) => (
            <Fragment key={s}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    background: i < step ? "var(--accent)" : i === step ? "transparent" : "var(--bg-2)",
                    border: "1px solid " + (i <= step ? "var(--accent)" : "var(--line-2)"),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: i < step ? "#000" : i === step ? "var(--accent)" : "var(--fg-faint)",
                    fontFamily: "var(--font-mono)",
                    fontSize: 11,
                    fontWeight: 600,
                  }}
                >
                  {i < step ? <Icon name="check" size={10} color="#000" strokeWidth={3} /> : i + 1}
                </span>
                <span className="mono" style={{ fontSize: 11, color: i <= step ? "var(--fg)" : "var(--fg-faint)" }}>
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <span style={{ width: 24, height: 1, background: i < step ? "var(--accent)" : "var(--line)" }}></span>
              )}
            </Fragment>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "48px 28px", position: "relative" }}>
        <div style={{ width: 460, maxWidth: "100%" }} className="fade-in" key={step}>
          {step === 0 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 32 }}>
                <BrandMark size={28} />
              </div>
              <div className="card" style={{ padding: 32 }}>
                <h2 style={{ fontSize: 28, marginBottom: 8, textAlign: "center" }}>Sign in to Sayonara</h2>
                <p style={{ color: "var(--fg-mute)", fontSize: 13.5, textAlign: "center", marginBottom: 28 }}>
                  Start in 30 seconds. No credit card. Apache 2.0.
                </p>

                <button
                  onClick={beginOAuth}
                  disabled={oauthState !== "idle"}
                  className="btn lg"
                  style={{ width: "100%", justifyContent: "center", padding: "12px 18px" }}
                >
                  {oauthState === "idle" && (
                    <>
                      <Icon name="github" size={15} /> Continue with GitHub
                    </>
                  )}
                  {oauthState === "redirecting" && (
                    <>
                      <Icon name="refresh" size={14} /> Redirecting to GitHub…
                    </>
                  )}
                  {oauthState === "granting" && (
                    <>
                      <Icon name="refresh" size={14} /> Authorizing scopes…
                    </>
                  )}
                  {oauthState === "success" && (
                    <>
                      <Icon name="check" size={14} color="var(--accent)" /> Signed in as alexp
                    </>
                  )}
                </button>

                <button className="btn lg" style={{ width: "100%", justifyContent: "center", padding: "12px 18px", marginTop: 10 }}>
                  <Icon name="google" size={15} /> Continue with Google
                </button>

                <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "22px 0" }}>
                  <span style={{ flex: 1, height: 1, background: "var(--line)" }}></span>
                  <span className="mono" style={{ fontSize: 10, color: "var(--fg-faint)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    or
                  </span>
                  <span style={{ flex: 1, height: 1, background: "var(--line)" }}></span>
                </div>

                <div>
                  <label className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    Work email
                  </label>
                  <input
                    placeholder="you@company.com"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      marginTop: 6,
                      background: "var(--bg-2)",
                      border: "1px solid var(--line-2)",
                      borderRadius: 6,
                      color: "var(--fg)",
                      fontSize: 13,
                      outline: "none",
                    }}
                  />
                  <button className="btn" style={{ width: "100%", justifyContent: "center", marginTop: 10 }}>
                    Email me a magic link <Icon name="arrowR" size={11} />
                  </button>
                </div>

                <div
                  style={{
                    marginTop: 22,
                    paddingTop: 18,
                    borderTop: "1px dashed var(--line)",
                    fontSize: 11.5,
                    color: "var(--fg-faint)",
                    textAlign: "center",
                  }}
                >
                  By continuing you agree to our{" "}
                  <a style={{ color: "var(--fg-2)", textDecoration: "underline", cursor: "pointer" }}>Terms</a> and{" "}
                  <a style={{ color: "var(--fg-2)", textDecoration: "underline", cursor: "pointer" }}>Privacy Policy</a>.
                </div>
              </div>

              {oauthState === "granting" && (
                <div className="card fade-in" style={{ padding: 18, marginTop: 14, background: "var(--bg-1)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <Icon name="github" size={14} />
                    <span className="mono" style={{ fontSize: 12 }}>github.com/login/oauth</span>
                  </div>
                  <div style={{ fontSize: 13, color: "var(--fg-2)" }}>Sayonara is requesting access to:</div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 4,
                      marginTop: 8,
                      fontSize: 12,
                      color: "var(--fg-mute)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {["read:user", "user:email", "read:org"].map((s) => (
                      <div key={s} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <Icon name="check" size={10} color="var(--accent)" /> {s}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="card" style={{ padding: 32, textAlign: "center" }}>
              <span
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--accent), var(--violet))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 18px",
                  boxShadow: "0 0 24px var(--accent-glow-strong)",
                }}
              >
                <Icon name="check" size={28} color="#000" strokeWidth={2.4} />
              </span>
              <h2 style={{ fontSize: 28, marginBottom: 8 }}>Welcome, Alex.</h2>
              <p style={{ color: "var(--fg-mute)", fontSize: 14, marginBottom: 28 }}>
                Let&apos;s get your first Sayonara project set up. This takes about a minute.
              </p>
              <div
                className="card"
                style={{ padding: 14, marginBottom: 18, display: "flex", alignItems: "center", gap: 12, background: "var(--bg-2)" }}
              >
                <span
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "oklch(0.6 0.15 60)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-mono)",
                    fontWeight: 700,
                    color: "#000",
                  }}
                >
                  AP
                </span>
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>alexp</div>
                  <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)" }}>alex@acme.dev · github.com/alexp</div>
                </div>
                <span className="tag accent" style={{ fontSize: 10 }}>verified</span>
              </div>
              <button onClick={() => setStep(2)} className="btn primary lg" style={{ width: "100%", justifyContent: "center" }}>
                Continue <Icon name="arrowR" size={12} />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="card" style={{ padding: 32 }}>
              <h2 style={{ fontSize: 24, marginBottom: 6 }}>Name your project</h2>
              <p style={{ color: "var(--fg-mute)", fontSize: 13, marginBottom: 24 }}>
                You can rename it later. This is just for your dashboard.
              </p>
              <label className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                Project name
              </label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="my-ai-app"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  marginTop: 6,
                  background: "var(--bg-2)",
                  border: "1px solid var(--line-2)",
                  borderRadius: 6,
                  color: "var(--fg)",
                  fontSize: 14,
                  fontFamily: "var(--font-mono)",
                  outline: "none",
                }}
              />
              <div className="mono" style={{ fontSize: 11, color: "var(--fg-faint)", marginTop: 6 }}>
                sayonara.dev/{name || "my-ai-app"}
              </div>

              <div style={{ marginTop: 22 }}>
                <label className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  Region
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginTop: 8 }}>
                  {[
                    { code: "us-east-1", label: "US East", def: true },
                    { code: "eu-west-1", label: "EU West", def: false },
                    { code: "ap-south-1", label: "AP South", def: false },
                  ].map((r) => (
                    <button
                      key={r.code}
                      className="mono"
                      style={{
                        padding: "10px",
                        borderRadius: 6,
                        background: r.def ? "var(--bg-3)" : "var(--bg-2)",
                        border: "1px solid " + (r.def ? "var(--accent)" : "var(--line)"),
                        color: r.def ? "var(--fg)" : "var(--fg-2)",
                        fontSize: 12,
                        textAlign: "left",
                        cursor: "pointer",
                      }}
                    >
                      <div>{r.code}</div>
                      <div style={{ color: "var(--fg-mute)", fontSize: 10, marginTop: 2 }}>{r.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 28 }}>
                <button onClick={() => setStep(1)} className="btn">Back</button>
                <button onClick={() => setStep(3)} className="btn primary" style={{ flex: 1, justifyContent: "center" }}>
                  Continue <Icon name="arrowR" size={11} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ width: 580 }}>
              <div className="card" style={{ padding: 32 }}>
                <h2 style={{ fontSize: 24, marginBottom: 6 }}>Pick your primitives</h2>
                <p style={{ color: "var(--fg-mute)", fontSize: 13, marginBottom: 22 }}>
                  What are you building? We&apos;ll wire these in. Add more anytime.
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {([
                    { name: "rag-pipeline", icon: "spark", desc: "Retrieval-augmented generation" },
                    { name: "vector-search", icon: "db", desc: "HNSW / IVF vector index" },
                    { name: "workflows", icon: "workflow", desc: "Durable execution" },
                    { name: "auth", icon: "lock", desc: "OAuth + RBAC" },
                    { name: "queue", icon: "queue", desc: "Distributed tasks" },
                    { name: "semantic-cache", icon: "bolt", desc: "LLM cache" },
                    { name: "events", icon: "plug", desc: "Pub/sub + webhooks" },
                    { name: "observability", icon: "eye", desc: "Traces, logs, metrics" },
                  ] as { name: string; icon: import("@/types/icons").IconName; desc: string }[]).map((p) => {
                    const on = primitives.has(p.name);
                    return (
                      <button
                        key={p.name}
                        onClick={() => {
                          const next = new Set(primitives);
                          if (on) next.delete(p.name);
                          else next.add(p.name);
                          setPrimitives(next);
                        }}
                        className="mono"
                        style={{
                          padding: "12px 14px",
                          borderRadius: 8,
                          background: on ? "rgba(52,211,153,0.06)" : "var(--bg-2)",
                          border: "1px solid " + (on ? "rgba(52,211,153,0.5)" : "var(--line)"),
                          textAlign: "left",
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          color: "var(--fg)",
                          position: "relative",
                        }}
                      >
                        <span
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 6,
                            background: "var(--bg-3)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: on ? "var(--accent)" : "var(--fg-mute)",
                          }}
                        >
                          <Icon name={p.icon} size={13} />
                        </span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 12.5, fontWeight: 500 }}>{p.name}</div>
                          <div style={{ fontFamily: "var(--font-sans)", fontSize: 11, color: "var(--fg-mute)", marginTop: 1 }}>{p.desc}</div>
                        </div>
                        {on && <Icon name="check" size={12} color="var(--accent)" strokeWidth={2.4} />}
                      </button>
                    );
                  })}
                </div>
                <div className="mono" style={{ marginTop: 18, fontSize: 11, color: "var(--fg-mute)" }}>
                  {primitives.size} selected · you can change this anytime
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 22 }}>
                  <button onClick={() => setStep(2)} className="btn">Back</button>
                  <button onClick={() => setStep(4)} className="btn primary" style={{ flex: 1, justifyContent: "center" }}>
                    Continue <Icon name="arrowR" size={11} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="card" style={{ padding: 32 }}>
              <h2 style={{ fontSize: 24, marginBottom: 6 }}>How will you use Sayonara?</h2>
              <p style={{ color: "var(--fg-mute)", fontSize: 13, marginBottom: 24 }}>
                We&apos;ll generate matching starter code.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { id: "nextjs", title: "Next.js app", desc: "TypeScript · App Router · Vercel-ready" },
                  { id: "node", title: "Node.js service", desc: "TypeScript · Fastify or Hono" },
                  { id: "python", title: "Python (FastAPI)", desc: "Async · Pydantic models" },
                  { id: "cli", title: "Just the CLI", desc: "I'll write my own integration" },
                ].map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStack(s.id)}
                    style={{
                      padding: 16,
                      borderRadius: 8,
                      background: stack === s.id ? "rgba(52,211,153,0.06)" : "var(--bg-2)",
                      border: "1px solid " + (stack === s.id ? "rgba(52,211,153,0.5)" : "var(--line)"),
                      color: "var(--fg)",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        border: "1.5px solid " + (stack === s.id ? "var(--accent)" : "var(--line-3)"),
                        background: stack === s.id ? "var(--accent)" : "transparent",
                        flexShrink: 0,
                      }}
                    ></span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 500, fontSize: 14 }}>{s.title}</div>
                      <div className="mono" style={{ fontSize: 11, color: "var(--fg-mute)", marginTop: 2 }}>{s.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 22 }}>
                <button onClick={() => setStep(3)} className="btn">Back</button>
                <button onClick={finishProvision} className="btn primary" style={{ flex: 1, justifyContent: "center" }}>
                  Create project <Icon name="arrowR" size={11} />
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div style={{ width: 540 }}>
              <div className="card" style={{ padding: 32 }}>
                <div style={{ textAlign: "center", marginBottom: 24 }}>
                  {provisioning ? (
                    <>
                      <span
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 14,
                          background: "var(--bg-2)",
                          border: "1px solid rgba(52,211,153,0.4)",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--accent)",
                          boxShadow: "0 0 20px var(--accent-glow)",
                        }}
                      >
                        <Icon name="refresh" size={26} />
                      </span>
                      <h2 style={{ fontSize: 24, marginTop: 16 }}>Provisioning your project…</h2>
                      <p style={{ color: "var(--fg-mute)", fontSize: 13, marginTop: 6 }}>This usually takes 15–20 seconds.</p>
                    </>
                  ) : (
                    <>
                      <span
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 14,
                          background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#000",
                          boxShadow: "0 0 24px var(--accent-glow-strong)",
                        }}
                      >
                        <Icon name="check" size={28} strokeWidth={2.4} />
                      </span>
                      <h2 style={{ fontSize: 28, marginTop: 16 }}>You&apos;re all set.</h2>
                      <p style={{ color: "var(--fg-mute)", fontSize: 14, marginTop: 6 }}>
                        {name || "my-ai-app"} is live in us-east-1.
                      </p>
                    </>
                  )}
                </div>

                <ProvisionChecklist primitives={[...primitives]} done={!provisioning} />

                {!provisioning && (
                  <>
                    <div className="card" style={{ padding: 16, marginTop: 20, background: "var(--bg-2)" }}>
                      <div className="mono" style={{ fontSize: 10, color: "var(--fg-mute)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                        Run this to start
                      </div>
                      <div className="mono" style={{ fontSize: 12.5, color: "var(--accent)" }}>
                        npx sayonara pull {name || "my-ai-app"}
                      </div>
                      <div className="mono" style={{ fontSize: 12.5, color: "var(--fg-2)", marginTop: 4 }}>
                        cd {name || "my-ai-app"} &amp;&amp; npx sayonara dev
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                      <Link href="/dashboard" className="btn primary" style={{ flex: 1, justifyContent: "center" }}>
                        Open dashboard <Icon name="arrowR" size={11} />
                      </Link>
                      <Link href="/docs" className="btn">
                        <Icon name="book" size={11} /> Read docs
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProvisionChecklist({ primitives, done }: { primitives: string[]; done: boolean }) {
  const baseSteps = ["Created organization", "Provisioned Postgres + pgvector", "Generated API keys"];
  const primSteps = primitives.map((p) => `Installed ${p}`);
  const steps = [...baseSteps, ...primSteps, "Deployed runtime"];

  const [progress, setProgress] = useState(done ? steps.length : 0);

  useEffect(() => {
    if (done) {
      setProgress(steps.length);
      return;
    }
    setProgress(0);
    const id = setInterval(() => {
      setProgress((p) => (p < steps.length ? p + 1 : p));
    }, 380);
    return () => clearInterval(id);
  }, [done, steps.length]);

  return (
    <div className="card" style={{ padding: 14, background: "var(--bg-1)" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {steps.map((s, i) => {
          const completed = i < progress;
          const active = i === progress && !done;
          return (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12.5 }}>
              {completed ? (
                <Icon name="check" size={12} color="var(--accent)" strokeWidth={2.4} />
              ) : active ? (
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    border: "1.5px solid var(--accent)",
                    borderTopColor: "transparent",
                    animation: "spin 0.8s linear infinite",
                  }}
                ></span>
              ) : (
                <span style={{ width: 12, height: 12, borderRadius: "50%", border: "1.5px solid var(--line-2)" }}></span>
              )}
              <span
                className="mono"
                style={{
                  color: completed ? "var(--fg-2)" : active ? "var(--accent)" : "var(--fg-faint)",
                  fontSize: 12,
                }}
              >
                {s}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
