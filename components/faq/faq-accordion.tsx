"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/constants";

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#132b6d]/8">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = open === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-bold text-[#132b6d] transition-colors hover:text-[#316fd4]"
              onClick={() => setOpen(isOpen ? null : idx)}
              aria-expanded={isOpen}
            >
              {item.q}
              {isOpen ? (
                <Minus size={20} className="shrink-0 text-[#316fd4]" aria-hidden />
              ) : (
                <Plus size={20} className="shrink-0 text-[#316fd4]" aria-hidden />
              )}
            </button>
            {isOpen && (
              <p className="pb-5 text-[0.9375rem] leading-relaxed text-[#5b6472]">{item.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}
