import type { CSSProperties, ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
};

export default function Section({ children, style, className = "" }: SectionProps) {
  return (
    <section
      className={className}
      style={{ maxWidth: 1280, margin: "0 auto", padding: "0 28px", ...style }}
    >
      {children}
    </section>
  );
}
