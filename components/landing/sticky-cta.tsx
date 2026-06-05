"use client";

import { useEffect, useState } from "react";

import { SCHEDULE_FORM_URL } from "@/lib/constants";

export function StickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className={`sticky-cta${visible ? " is-visible" : ""}`} role="region" aria-label="Quick consult">
      <div className="sticky-cta__inner">
        <div className="sticky-cta__text">
          Free consult — 5 minutes
          <small>No insurance · Licensed providers</small>
        </div>
        <a
          href={SCHEDULE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta btn-cta--sm"
        >
          Book now
        </a>
      </div>
    </div>
  );
}
