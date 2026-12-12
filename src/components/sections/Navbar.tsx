"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import Image from "next/image";

const links = [
  { href: "#sistema", label: "El sistema" },
  { href: "#reporte", label: "El reporte" },
  { href: "#roi", label: "Rentabilidad" },
  { href: "#porque", label: "Por qué Xentra" },
  { href: "#planes", label: "Planes" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-navy/95 backdrop-blur border-b border-white/5">
      <div className="mx-auto flex h-16 lg:h-20 max-w-370 items-center justify-between px-4 sm:px-6 lg:px-12">
        <a href="#" aria-label="Xentra CRM, inicio" onClick={() => setMenuOpen(false)}>
          <Image
            src="/brand/xentra-horizontal-blanco.svg"
            alt="Xentra"
            width={132}
            height={33}
            priority
            className="h-7 w-auto sm:h-8 lg:h-10"
          />
        </a>
        <nav aria-label="Navegación principal" className="flex items-center gap-3 md:gap-8 lg:gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="hidden text-sm font-medium text-white/80 hover:text-white md:block lg:text-base"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#demo"
            onClick={() => setMenuOpen(false)}
            className={buttonClasses({ size: "default" }, "min-h-11 whitespace-nowrap px-4 text-sm sm:min-h-10")}
          >
            Hablemos
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </nav>
      </div>
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Menú móvil"
          className="border-t border-white/10 bg-navy px-4 pb-5 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
