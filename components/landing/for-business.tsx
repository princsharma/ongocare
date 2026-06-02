import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function ForBusiness() {
  return (
    <section className="landing-section bg-muted" id="business">
      <div className="landing-container">
        <div
          className="business-cta-row"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            padding: "2rem",
            background: "var(--surface)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid rgba(19,43,109,0.08)",
          }}
        >
          <div style={{ flex: 1 }}>
            <p className="landing-eyebrow">Ongo for business</p>
            <h2 className="landing-h2" style={{ fontSize: "1.75rem" }}>
              Bring Ongo Care to your team or brand
            </h2>
            <p className="landing-lead" style={{ marginTop: "0.75rem" }}>
              We partner with employers, wellness brands, and health operators to offer
              Ongo Care services at scale. White-label options available.
            </p>
          </div>
          <Link href="#" className="btn-ghost" style={{ alignSelf: "flex-start", whiteSpace: "nowrap" }}>
            Business partnerships <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
