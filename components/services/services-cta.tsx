import { ArrowRight } from "lucide-react";
import { SCHEDULE_FORM_URL } from "@/lib/constants";

export function ServicesCta() {
  return (
    <section
      className="bg-gradient-to-br from-[#132b6d] via-[#1a4088] to-[#316fd4] px-5 py-20 text-center lg:px-8 lg:py-28"
      id="consult"
    >
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Your health. Your terms. Start today.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/85">
          Book a free consult with a licensed provider — no commitment, no insurance, no
          waiting room.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold text-[#132b6d] shadow-lg hover:-translate-y-0.5"
          >
            Book my free consult
            <ArrowRight size={18} />
          </a>
          <a
            href="#catalog"
            className="inline-flex items-center rounded-full border-2 border-white/40 px-7 py-3.5 text-base font-semibold text-white hover:bg-white/10"
          >
            Browse all services
          </a>
        </div>
      </div>
    </section>
  );
}
