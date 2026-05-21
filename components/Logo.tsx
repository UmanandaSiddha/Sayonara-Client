type LogoProps = { size?: number };

export default function Logo({ size = 18 }: LogoProps) {
  return (
    <span className="brand">
      <span className="glyph" style={{ width: size, height: size }}></span>
      <span>Sayonara</span>
    </span>
  );
}

export function BrandMark({ size = 18 }: LogoProps) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
      <span
        style={{
          width: size,
          height: size,
          position: "relative",
          borderRadius: 4,
          background: "linear-gradient(135deg, var(--accent), var(--accent-2))",
          boxShadow: "0 0 14px var(--accent-glow)",
        }}
      >
        <span style={{ position: "absolute", inset: 3, background: "var(--bg-0)", borderRadius: 2 }}></span>
        <span
          style={{
            position: "absolute",
            left: "50%",
            top: 3,
            bottom: 3,
            width: 2,
            transform: "translateX(-50%)",
            background: "var(--accent)",
            boxShadow: "0 0 6px var(--accent)",
          }}
        ></span>
      </span>
      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, letterSpacing: "-0.02em", fontSize: 15 }}>
        sayonara
      </span>
    </span>
  );
}
