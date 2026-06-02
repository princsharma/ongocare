"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/lib/constants";

function useCountUp(target: number, decimals: number, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(decimals ? Number((target * eased).toFixed(decimals)) : Math.floor(target * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [active, target, decimals]);
  return val;
}

function StatItem({
  value,
  suffix,
  label,
  decimals = 0,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const count = useCountUp(value, decimals, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setActive(true), {
      threshold: 0.3,
      rootMargin: "-40px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const display =
    decimals > 0
      ? count.toFixed(decimals)
      : value >= 1000
        ? count.toLocaleString()
        : String(count);

  return (
    <div className="trust-strip__item" ref={ref}>
      <div className="trust-strip__value">
        {display}
        {suffix}
      </div>
      <div className="trust-strip__label">{label}</div>
    </div>
  );
}

export function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Patient trust metrics">
      <div className="trust-strip__grid">
        {STATS.map((s) => (
          <StatItem
            key={s.label}
            value={s.value}
            suffix={s.suffix}
            label={s.label}
            decimals={"decimals" in s ? s.decimals : 0}
          />
        ))}
      </div>
    </section>
  );
}
