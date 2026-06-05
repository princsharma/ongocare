import { FaqAccordion } from "@/components/faq/faq-accordion";
import { SCHEDULE_FORM_URL } from "@/lib/constants";

export function FAQ() {
  return (
    <section className="landing-section" id="faq">
      <div className="landing-container" style={{ maxWidth: "720px" }}>
        <div className="landing-center" style={{ marginBottom: "2rem" }}>
          <p className="landing-eyebrow">FAQ</p>
          <h2 className="landing-h2">Questions before you start?</h2>
          <p className="landing-lead" style={{ marginTop: "0.75rem" }}>
            Transparent answers — no insurance, no waiting rooms, no runaround.
          </p>
        </div>

        <FaqAccordion />

        <div className="inline-cta" style={{ marginTop: "2rem" }}>
          <p style={{ margin: 0, fontWeight: 600, color: "var(--secondary)" }}>Still unsure?</p>
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta btn-cta--sm"
          >
            Talk to a provider — free
          </a>
        </div>
      </div>
    </section>
  );
}
