"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SCHEDULE_FORM_URL } from "@/lib/constants";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a href="/" className="site-nav__logo">
          Ongo <span>Care</span>
        </a>

        <nav className="site-nav__links" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <a href="#" className="nav-login">
            Log in
          </a>
          <a
            href={SCHEDULE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta btn-cta--sm"
          >
            GET STARTED
          </a>
          <button
            type="button"
            className="nav-mobile-btn"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            style={{ padding: "0.5rem", background: "none", border: "none", cursor: "pointer" }}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="lg:hidden"
          style={{
            padding: "1rem 1.25rem 1.25rem",
            borderTop: "1px solid rgba(19,43,109,0.08)",
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
          }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ padding: "0.75rem 0", fontWeight: 600, color: "var(--secondary)", textDecoration: "none" }}
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
