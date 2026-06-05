import Link from "next/link";
import {
  Scale,
  Sparkles,
  Heart,
  HeartHandshake,
  FlaskConical,
  Droplets,
  Sparkle,
  FileCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, SCHEDULE_FORM_URL } from "@/lib/constants";

const icons: Record<string, LucideIcon> = {
  Scale,
  Sparkles,
  Heart,
  HeartHandshake,
  FlaskConical,
  Droplets,
  Sparkle,
  FileCheck,
};

export function ServicesGrid() {
  return (
    <section className="landing-section bg-soft" id="services-preview">
      <div className="landing-container landing-center">
        <p className="landing-eyebrow">What we treat</p>
        <h2 className="landing-h2">One platform. Every treatment you need.</h2>
        <p className="landing-lead" style={{ marginTop: "1rem" }}>
          Browse our full range of online telehealth services — each backed by licensed
          providers and science-based protocols.
        </p>

        <div className="services-grid" style={{ marginTop: "2.5rem", textAlign: "left" }}>
          {SERVICES.map((s) => {
            const Icon = icons[s.icon] ?? Sparkles;
            return (
              <Link key={s.title} href={s.href} className="service-card">
                <div className="service-card__icon">
                  <Icon size={20} aria-hidden />
                </div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.description}</p>
                <div className="service-card__footer">
                  <span className="service-card__price">{s.price}</span>
                  <span className="service-card__cta">
                    {s.cta} <ArrowRight size={14} style={{ display: "inline", verticalAlign: "middle" }} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="inline-cta">
          <Link href="/services" className="btn-ghost" style={{ fontWeight: 600 }}>
            View all services
          </Link>
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta btn-cta--sm"
          >
            Book a free consult — takes 5 min
          </a>
        </div>
      </div>
    </section>
  );
}
