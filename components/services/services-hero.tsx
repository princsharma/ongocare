import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { SERVICES, SCHEDULE_FORM_URL } from "@/lib/constants";

const HERO_IMG =
  "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85";

export function ServicesHero() {
  return (
    <section
      className="relative mt-[72px] overflow-hidden bg-gradient-to-br from-[#132b6d] via-[#1a4088] to-[#316fd4]"
      aria-labelledby="services-page-title"
    >
      <div className="absolute inset-0 opacity-40">
        <Image src={HERO_IMG} alt="" fill className="object-cover" sizes="100vw" priority />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#132b6d]/95 via-[#132b6d]/75 to-[#132b6d]/40" />

      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <nav
            className="mb-5 flex items-center gap-2 text-sm font-semibold text-white/60"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="text-white/80 transition-colors hover:text-white">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden />
            <span>Services</span>
          </nav>

          <h1
            id="services-page-title"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl"
          >
            Treatments &amp;{" "}
            <span className="text-[#5b8df0]">care programs</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Browse every Ongo Care service — from GLP-1 weight loss to longevity, sexual
            health, labs, and more. Licensed providers, transparent pricing, delivered to
            your door.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SCHEDULE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-bold text-[#132b6d] shadow-lg shadow-black/20 transition-transform hover:-translate-y-0.5"
            >
              Get a free consult
              <ArrowRight size={18} />
            </a>
            <a
              href="#catalog"
              className="inline-flex items-center rounded-full border-2 border-white/40 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              View all treatments
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-5">
          <div className="flex flex-wrap gap-2">
            {SERVICES.slice(0, 5).map((s) => (
              <Link
                key={s.slug}
                href={`#${s.slug}`}
                className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:text-sm"
              >
                {s.title}
              </Link>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
            {[
              { val: "15+", label: "Treatments" },
              { val: "50", label: "States" },
              { val: "24hr", label: "Response" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="text-xl font-extrabold text-white sm:text-2xl">{item.val}</p>
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/65 sm:text-xs">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-12 bg-white"
        style={{ clipPath: "ellipse(80% 100% at 50% 100%)" }}
        aria-hidden
      />
    </section>
  );
}
