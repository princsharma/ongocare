import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RESOURCES } from "@/lib/constants";

export function Resources() {
  return (
    <section className="landing-section" id="resources">
      <div className="landing-container landing-center">
        <p className="landing-eyebrow">Learn more</p>
        <h2 className="landing-h2">Health education, simplified</h2>

        <div
          style={{
            marginTop: "2rem",
            display: "grid",
            gap: "1rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            textAlign: "left",
          }}
        >
          {RESOURCES.map((r) => (
            <Link
              key={r.title}
              href={r.href}
              style={{
                display: "block",
                padding: "1.5rem",
                background: "var(--surface)",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(19,43,109,0.08)",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <h3 style={{ fontWeight: 700, color: "var(--secondary)", marginBottom: "0.5rem" }}>
                {r.title}
              </h3>
              <p style={{ fontSize: "0.875rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
                {r.description}
              </p>
              <span className="btn-link" style={{ display: "inline-flex", marginTop: "1rem", alignItems: "center", gap: "0.25rem" }}>
                Read guide <ArrowRight size={16} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
