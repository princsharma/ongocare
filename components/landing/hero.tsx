"use client";

import Image from "next/image";
import { ArrowRight, Shield, MapPin, Clock } from "lucide-react";
import { SCHEDULE_FORM_URL } from "@/lib/constants";

const HERO_IMG =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero__grid">
        <div className="hero__content">
          <p className="landing-eyebrow">Licensed online care · 40+ states</p>
          <h1 className="landing-h1">
            Feel better. Live longer. <em>Start today.</em>
          </h1>
          <p className="landing-lead" style={{ marginTop: "1.25rem" }}>
            Ongo Care connects you with licensed providers for personalized weight
            loss, longevity, sexual health, and wellness treatments — all online,
            all delivered to your door.
          </p>

          <div className="hero__actions">
            <a
              href={SCHEDULE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta btn-cta--lg"
            >
              Get a free consult
              <ArrowRight size={20} aria-hidden />
            </a>
            <a href="/services" className="btn-ghost">
              Explore services
            </a>
          </div>

          <div className="hero__trust">
            <span className="hero__trust-item">
              <Shield aria-hidden />
              No insurance required
            </span>
            <span className="hero__trust-item">
              <MapPin aria-hidden />
              Licensed U.S. providers
            </span>
            <span className="hero__trust-item">
              <Clock aria-hidden />
              Results in days, not months
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__image-wrap">
            <Image
              src={HERO_IMG}
              alt="Licensed provider offering personalized telehealth care"
              fill
              priority
              sizes="(max-width: 960px) 100vw, 50vw"
            />
            <div className="hero__badge">
              <div>
                <div className="hero__badge-stars">★★★★★ 4.8/5</div>
                <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.15rem" }}>
                  Average patient rating
                </div>
              </div>
              <a
                href={SCHEDULE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta btn-cta--sm"
              >
                Start free
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
