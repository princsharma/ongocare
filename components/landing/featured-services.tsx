import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED_SERVICES, SCHEDULE_FORM_URL } from "@/lib/constants";

export function FeaturedServices() {
  const [hero, ...rest] = FEATURED_SERVICES;

  return (
    <section className="landing-section" id="popular">
      <div className="landing-container">
        <p className="landing-eyebrow">Most popular</p>
        <h2 className="landing-h2">Where most patients start</h2>

        <div style={{ display: "grid", gap: "1rem", marginTop: "2rem" }}>
          <div className="featured-block featured-block--highlight">
            {hero.tag && <span className="featured-tag">{hero.tag}</span>}
            <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "0.75rem" }}>
              {hero.title}
            </h3>
            <p style={{ fontSize: "0.9375rem", lineHeight: 1.6, opacity: 0.9, maxWidth: "40rem" }}>
              {hero.description}
            </p>
            {hero.stat && (
              <p className="featured-block__stat" style={{ marginTop: "1rem", fontWeight: 700, fontSize: "0.9375rem" }}>
                {hero.stat}
              </p>
            )}
            <div style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href={SCHEDULE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta"
              >
                Get started — free consult
                <ArrowRight size={18} />
              </a>
              <Link href={hero.href} className="btn-ghost">
                Learn more
              </Link>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gap: "1rem",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            }}
          >
            {rest.map((item) => (
              <div key={item.title} className="featured-block">
                <h3 style={{ fontSize: "1.125rem", fontWeight: 700, color: "var(--secondary)", marginBottom: "0.5rem" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.875rem", lineHeight: 1.6, color: "var(--text-muted)" }}>
                  {item.description}
                </p>
                <Link href={item.href} className="btn-link" style={{ display: "inline-flex", marginTop: "1rem", alignItems: "center", gap: "0.25rem" }}>
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
