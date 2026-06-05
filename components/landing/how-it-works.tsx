import { HOW_IT_WORKS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section className="landing-section" id="how-it-works">
      <div className="landing-container landing-center">
        <p className="landing-eyebrow">How it works</p>
        <h2 className="landing-h2">Online care that actually works</h2>
        <p className="landing-lead" style={{ marginTop: "1rem" }}>
          From your first consult to your first treatment — the whole process takes days,
          not weeks.
        </p>

        <div className="steps" style={{ marginTop: "2.5rem", background: "var(--surface)", borderRadius: "var(--radius-lg)", border: "1px solid rgba(19,43,109,0.08)", overflow: "hidden" }}>
          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} className="step-card">
              <div className="step-card__num">{step.step}</div>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__desc">{step.description}</p>
            </div>
          ))}
        </div>

        <a
          href={SCHEDULE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta"
          style={{ marginTop: "2rem" }}
        >
          Start with a free consult
        </a>
      </div>
    </section>
  );
}
