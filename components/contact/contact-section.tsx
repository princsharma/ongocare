import Link from "next/link";
import { ChevronRight, Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { ContactForm } from "@/components/contact/contact-form";

const CONTACT_INFO = [
  {
    icon: Mail,
    title: "Email",
    detail: "support@ongocare.com",
    href: "mailto:support@ongocare.com",
  },
  {
    icon: Phone,
    title: "Phone",
    detail: "1 (888) 466-4627",
    href: "tel:+18884664627",
  },
  {
    icon: MapPin,
    title: "Address",
    detail: "123 Health Parkway, Suite 400, Austin, TX 78701",
  },
  {
    icon: Clock,
    title: "Response time",
    detail: "Within 1 business day",
  },
  {
    icon: MessageCircle,
    title: "Patient support",
    detail: "Log in to message your care team directly.",
    href: "#",
  },
] as const;

export function ContactSection() {
  return (
    <>
      <section
        className="bg-gradient-to-b from-[#e9f0ff] to-white px-5 pb-10 pt-28 lg:px-8 lg:pb-14 lg:pt-32"
        aria-labelledby="contact-page-title"
      >
        <div className="mx-auto max-w-6xl">
          <nav
            className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#5b6472]"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="text-[#132b6d] transition-colors hover:text-[#316fd4]">
              Home
            </Link>
            <ChevronRight size={14} aria-hidden />
            <span>Contact us</span>
          </nav>

          <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-[#316fd4]">
            Get in touch
          </p>
          <h1
            id="contact-page-title"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#132b6d] sm:text-5xl"
          >
            We&apos;re here to <span className="text-[#316fd4]">help.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5b6472] sm:text-lg">
            Questions about treatments, your account, or partnerships — send us a message
            and our team will get back to you shortly.
          </p>
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="rounded-3xl border border-[#132b6d]/8 bg-white p-6 shadow-[0_4px_24px_rgba(19,43,109,0.08)] sm:p-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#132b6d]">
              Send a message
            </h2>
            <p className="mt-2 mb-7 text-base text-[#5b6472]">
              Fill out the form and we&apos;ll respond by email.
            </p>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-4">
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {CONTACT_INFO.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-2xl bg-[#f8fbff] p-5 text-[#316fd4]"
                >
                  <item.icon size={20} className="mt-0.5 shrink-0" aria-hidden />
                  <div>
                    <p className="m-0 mb-1 text-xs font-bold uppercase tracking-wider text-[#5b6472]">
                      {item.title}
                    </p>
                    {"href" in item && item.href ? (
                      <a
                        href={item.href}
                        className="text-[0.9375rem] font-semibold text-[#132b6d] no-underline hover:text-[#316fd4]"
                      >
                        {item.detail}
                      </a>
                    ) : (
                      <p className="m-0 text-[0.9375rem] font-semibold text-[#132b6d]">
                        {item.detail}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex gap-3 rounded-2xl bg-[#eef3fb] p-4 text-[#5b6472]">
              <ShieldAlert size={18} className="mt-0.5 shrink-0" aria-hidden />
              <p className="m-0 text-[0.8125rem] leading-relaxed">
                Ongo Care does not provide emergency medical services. If you are
                experiencing a medical emergency, call 911.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/faq"
                className="text-sm font-bold text-[#316fd4] no-underline hover:underline"
              >
                Browse FAQ
              </Link>
              <span className="text-[#132b6d]/20" aria-hidden>
                ·
              </span>
              <Link
                href="/#consult"
                className="text-sm font-bold text-[#316fd4] no-underline hover:underline"
              >
                GET STARTED
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
