"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/portfolioData";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    function update() {
      setScrolled(window.scrollY > 32);
      let current = "#inicio";
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= window.innerHeight * 0.4)
          current = "#" + section.id;
      });
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={scrolled || open ? "solid" : ""}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href="#inicio"
          aria-label="Evandro Machado, início"
          onClick={() => setOpen(false)}
        >
          <svg
            width="58"
            height="32"
            viewBox="0 0 58 32"
            fill="currentColor"
            aria-hidden
          >
            <path d="M6 4h19l-1.4 5.5h-19zM3.7 13h17l-1.4 5.5h-17zM1.5 22h19L19 27.5H0zM22 27.5 28 4h6l4 13L48 4h7l-6 23.5h-6l3.5-13.8L36 26l-4.2-12.3-3.6 13.8z" />
            <circle cx="55" cy="25" r="3" fill="var(--accent)" />
          </svg>
        </a>
        <button
          className="toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {NAV_LINKS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="talk" href="#contact" onClick={() => setOpen(false)}>
          Vamos conversar <ArrowUpRight size={18} />
        </a>
      </div>
    </header>
  );
}
