import { SCHEDULE_FORM_URL } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="cta-band" id="consult">
      <div className="landing-container landing-center">
        <h2 className="landing-h2">Your health. Your terms. Start today.</h2>
        <p className="landing-lead" style={{ marginTop: "1rem" }}>
          Book a free consult with a licensed provider and find out which treatments are
          right for you — no commitment, no insurance, no waiting room.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center", marginTop: "2rem" }}>
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta btn-cta--lg"
          >
            Book my free consult
          </a>
          <a href="#services" className="btn-ghost">
            Browse all services
          </a>
        </div>
      </div>
    </section>
  );
}
