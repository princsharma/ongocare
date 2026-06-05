import Link from "next/link";
import { FOOTER_LINKS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="landing-container">
        <div
          style={{
            display: "grid",
            gap: "2rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          }}
        >
          <div>
            <div className="site-nav__logo" style={{ color: "#fff", marginBottom: "0.75rem" }}>
              Ongo <span style={{ color: "var(--accent)" }}>Care</span>
            </div>
            <p style={{ fontSize: "0.8125rem", lineHeight: 1.6 }}>
              Licensed online telehealth — delivered to your door.
            </p>
          </div>

          <div>
            <h4 style={{ color: "#fff", fontWeight: 700, marginBottom: "0.75rem", fontSize: "0.875rem" }}>Services</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {FOOTER_LINKS.services.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: "#fff", fontWeight: 700, marginBottom: "0.75rem", fontSize: "0.875rem" }}>Resources</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {FOOTER_LINKS.resources.map((l) => (
                <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: "#fff", fontWeight: 700, marginBottom: "0.75rem", fontSize: "0.875rem" }}>Company</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {FOOTER_LINKS.company.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    {...(l.href === SCHEDULE_FORM_URL
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="site-footer__disclaimer">
          © 2025 Ongo Care. Telehealth services provided by licensed healthcare practitioners.
          Ongo Care does not provide emergency medical services. Content on this site is for
          informational purposes only and does not constitute medical advice.
        </p>
      </div>
    </footer>
  );
}
