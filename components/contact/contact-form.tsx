"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const SUBJECTS = [
  "General inquiry",
  "Billing & payments",
  "Account help",
  "Partnerships",
  "Other",
] as const;

const fieldClass =
  "w-full rounded-[10px] border border-[#132b6d]/12 bg-[#f8fbff] px-4 py-3 text-[0.9375rem] text-[#111827] transition-[border-color,box-shadow] outline-none focus:border-[#316fd4] focus:ring-[3px] focus:ring-[#316fd4]/15";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl bg-[#e9f0ff] p-8 text-[#132b6d]">
        <CheckCircle2 size={40} aria-hidden className="text-[#316fd4]" />
        <h3 className="m-0 text-xl font-extrabold">Message sent</h3>
        <p className="m-0 leading-relaxed text-[#5b6472]">
          Thanks for reaching out. Our team typically responds within one business day.
        </p>
        <button
          type="button"
          className="mt-1 text-sm font-semibold text-[#316fd4] hover:underline"
          onClick={() => setSubmitted(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[#132b6d]">First name</span>
          <input
            type="text"
            name="firstName"
            required
            autoComplete="given-name"
            className={fieldClass}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold text-[#132b6d]">Last name</span>
          <input
            type="text"
            name="lastName"
            required
            autoComplete="family-name"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-[#132b6d]">Email</span>
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-[#132b6d]">Subject</span>
        <select name="subject" required defaultValue="" className={fieldClass}>
          <option value="" disabled>
            Select a topic
          </option>
          {SUBJECTS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-semibold text-[#132b6d]">Message</span>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="How can we help?"
          className={`${fieldClass} min-h-32 resize-y`}
        />
      </label>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#316fd4] px-7 py-4 text-base font-bold text-white shadow-[0_8px_24px_rgba(49,111,212,0.35)] transition-transform hover:-translate-y-0.5 sm:w-auto"
      >
        Send message
        <ArrowRight size={18} aria-hidden />
      </button>
    </form>
  );
}
