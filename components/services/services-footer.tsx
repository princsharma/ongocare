import Link from "next/link";
import { FOOTER_LINKS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function ServicesFooter() {
  return (
    <footer className="bg-[#132b6d] px-5 py-12 text-sm text-white/75 lg:px-8 lg:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold text-white">
            Ongo <span className="text-[#5b8df0]">Care</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed">Licensed telehealth — delivered to your door.</p>
        </div>
        {(
          [
            { title: "Services", links: FOOTER_LINKS.services },
            { title: "Resources", links: FOOTER_LINKS.resources },
            { title: "Company", links: FOOTER_LINKS.company },
          ] as const
        ).map((col) => (
          <div key={col.title}>
            <h4 className="font-bold text-white">{col.title}</h4>
            <ul className="mt-3 flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="hover:text-white"
                    {...(l.href === SCHEDULE_FORM_URL
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-white/10 pt-6 text-xs leading-relaxed opacity-70">
        © 2025 Ongo Care. Telehealth services provided by licensed healthcare practitioners.
        Ongo Care does not provide emergency medical services. Content on this site is for
        informational purposes only and does not constitute medical advice.
      </p>
    </footer>
  );
}
