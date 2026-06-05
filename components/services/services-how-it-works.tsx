import { HOW_IT_WORKS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function ServicesHowItWorks() {
  return (
    <section className="px-5 py-16 lg:px-8 lg:py-24" id="how-it-works">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#316fd4]">
          How it works
        </p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#132b6d] sm:text-4xl">
          Online care that actually works
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-base text-[#5b6472] sm:text-lg">
          From your first consult to your first treatment — days, not weeks.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step) => (
            <div
              key={step.step}
              className="rounded-2xl border border-[#132b6d]/8 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e9f0ff] text-sm font-extrabold text-[#316fd4]">
                {step.step}
              </div>
              <h3 className="font-bold text-[#132b6d]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5b6472]">{step.description}</p>
            </div>
          ))}
        </div>

        <a
          href={SCHEDULE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full bg-[#316fd4] px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-[#316fd4]/35 hover:bg-[#2859b8]"
        >
          Start with a free consult
        </a>
      </div>
    </section>
  );
}
