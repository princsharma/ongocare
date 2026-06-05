"use client";

import { useState } from "react";
import { STATES, SCHEDULE_FORM_URL } from "@/lib/constants";

export function StateCoverage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="landing-section bg-soft" id="states">
      <div className="landing-container landing-center">
        <p className="landing-eyebrow">Available near you</p>
        <h2 className="landing-h2">Serving patients in 40+ states</h2>
        <p className="landing-lead" style={{ marginTop: "1rem" }}>
          Ongo Care&apos;s licensed provider network covers most of the U.S. Select your
          state to see which services are available where you live.
        </p>

        <div className="states-grid" style={{ marginTop: "2rem" }}>
          {STATES.map((state) => (
            <button
              key={state}
              type="button"
              className={`state-pill${selected === state ? " is-active" : ""}`}
              onClick={() => setSelected(selected === state ? null : state)}
            >
              {state}
            </button>
          ))}
        </div>

        {selected && (
          <p style={{ marginTop: "1.5rem", fontSize: "0.9375rem", color: "var(--text-muted)" }}>
            Services in <strong style={{ color: "var(--secondary)" }}>{selected}</strong> are
            confirmed during your free consult.{" "}
            <a
              href={SCHEDULE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link"
            >
              Check availability →
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
