"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = TESTIMONIALS[i];

  return (
    <section className="landing-section">
      <div className="landing-container landing-center">
        <p className="landing-eyebrow">Patient stories</p>
        <h2 className="landing-h2">Real results from real patients</h2>

        <div style={{ maxWidth: "40rem", margin: "2rem auto 0" }}>
          <blockquote className="testimonial-card">
            <p className="testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
            <span className="testimonial-card__result">{t.detail}</span>
            <footer style={{ marginTop: "1.25rem", fontWeight: 700, color: "var(--secondary)" }}>
              — {t.name}
            </footer>
          </blockquote>

          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginTop: "1.25rem" }}>
            <button
              type="button"
              onClick={() => setI((n) => (n - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous"
              style={{ padding: "0.5rem", border: "1px solid rgba(19,43,109,0.15)", borderRadius: "50%", background: "#fff", cursor: "pointer" }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => setI((n) => (n + 1) % TESTIMONIALS.length)}
              aria-label="Next"
              style={{ padding: "0.5rem", border: "1px solid rgba(19,43,109,0.15)", borderRadius: "50%", background: "#fff", cursor: "pointer" }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <a
          href={SCHEDULE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta"
          style={{ marginTop: "2rem" }}
        >
          Join 50,000+ patients — free consult
        </a>
      </div>
    </section>
  );
}
