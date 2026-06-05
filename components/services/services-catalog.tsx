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

export function ServicesCatalog() {
  return (
    <section className="bg-[#f8fbff] px-5 py-16 lg:px-8 lg:py-24" id="catalog">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#316fd4]">
          Full catalog
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#132b6d] sm:text-4xl">
          Every treatment we offer
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5b6472] sm:text-lg">
          Select a program below or book a free consult — we&apos;ll match you with the
          right licensed provider.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service) => {
            const Icon = icons[service.icon] ?? Sparkles;
            return (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 rounded-2xl border border-[#132b6d]/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-[#316fd4]/30 hover:shadow-lg hover:shadow-[#316fd4]/10 sm:p-7"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#e9f0ff] text-[#316fd4]">
                      <Icon size={22} aria-hidden />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#132b6d]">{service.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#5b6472]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                    <span className="text-sm font-bold text-[#316fd4]">{service.price}</span>
                    <a
                      href={SCHEDULE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#316fd4] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#316fd4]/30 transition-colors hover:bg-[#2859b8]"
                    >
                      {service.cta}
                      <ArrowRight size={14} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 rounded-2xl bg-[#e9f0ff] p-6">
          <p className="font-semibold text-[#132b6d]">Not sure which treatment fits you?</p>
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#316fd4] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#316fd4]/30 hover:bg-[#2859b8]"
          >
            Book a free consult — takes 5 min
          </a>
        </div>
      </div>
    </section>
  );
}
