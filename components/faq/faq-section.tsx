import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { FaqAccordion } from "@/components/faq/faq-accordion";

export function FaqSection() {
  return (
    <>
      <section
        className="bg-gradient-to-b from-[#e9f0ff] to-white px-5 pb-10 pt-28 lg:px-8 lg:pb-14 lg:pt-32"
        aria-labelledby="faq-page-title"
      >
        <div className="mx-auto max-w-3xl text-center">
          <nav
            className="mb-5 flex items-center justify-center gap-2 text-sm font-semibold text-[#5b6472]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="text-[#132b6d] transition-colors hover:text-[#316fd4]">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden />
            <span>FAQ</span>
          </nav>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#316fd4]">
            FAQ
          </p>
          <h1
            id="faq-page-title"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#132b6d] sm:text-5xl"
          >
            Questions before you <span className="text-[#316fd4]">start?</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5b6472] sm:text-lg">
            Transparent answers — no insurance, no waiting rooms, no runaround.
          </p>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-[#132b6d]/8 bg-white p-6 shadow-[0_4px_24px_rgba(19,43,109,0.08)] sm:p-8">
            <FaqAccordion />
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 rounded-2xl bg-[#f8fbff] p-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="m-0 font-bold text-[#132b6d]">Still have questions?</p>
              <p className="mt-1 text-sm text-[#5b6472]">
                Reach out to our team or start with a free consult.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full border-2 border-[#132b6d]/15 px-5 py-2.5 text-sm font-semibold text-[#132b6d] transition-colors hover:bg-white"
              >
                Contact us
              </Link>
              <Link
                href="/#consult"
                className="inline-flex items-center gap-2 rounded-full bg-[#316fd4] px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(49,111,212,0.35)] transition-transform hover:-translate-y-0.5"
              >
                GET STARTED
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
