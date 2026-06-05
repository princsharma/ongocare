"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function ServicesNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#132b6d]/5 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 lg:px-8">
        <Link href="/" className="text-xl font-extrabold tracking-tight text-[#132b6d]">
          Ongo <span className="text-[#316fd4]">Care</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                l.href === "/services"
                  ? "bg-[#e9f0ff] text-[#316fd4]"
                  : "text-[#5b6472] hover:bg-[#f8fbff] hover:text-[#132b6d]"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#"
            className="hidden text-sm font-semibold text-[#5b6472] hover:text-[#132b6d] sm:inline"
          >
            Log in
          </Link>
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-[#316fd4] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#316fd4]/30 hover:bg-[#2859b8] sm:inline-flex"
          >
            Free consult
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-[#132b6d] lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-[#132b6d]/8 bg-white px-5 py-4 lg:hidden">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className="block py-3 font-semibold text-[#132b6d]"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex w-full justify-center rounded-full bg-[#316fd4] px-5 py-3 font-bold text-white"
            onClick={() => setOpen(false)}
          >
            Free consult
          </a>
        </nav>
      )}
    </header>
  );
}
