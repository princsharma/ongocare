import {
  BadgeCheck,
  Wallet,
  Zap,
  Microscope,
  Monitor,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import { WHY_US } from "@/lib/constants";

const iconMap: Record<string, LucideIcon> = {
  BadgeCheck,
  Wallet,
  Zap,
  Microscope,
  Monitor,
  MessageCircle,
};

export function WhyOngoCare() {
  return (
    <section className="landing-section bg-muted" id="why-us">
      <div className="landing-container landing-center">
        <p className="landing-eyebrow">Why us</p>
        <h2 className="landing-h2">Healthcare the way it should be</h2>

        <div className="why-grid" style={{ marginTop: "2.5rem", textAlign: "left" }}>
          {WHY_US.map((item) => {
            const Icon = iconMap[item.icon] ?? BadgeCheck;
            return (
              <div key={item.title} className="why-item">
                <div style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                  <Icon size={20} color="var(--primary)" style={{ flexShrink: 0, marginTop: "0.15rem" }} aria-hidden />
                  <div>
                    <h3 className="why-item__title">{item.title}</h3>
                    <p className="why-item__desc">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
