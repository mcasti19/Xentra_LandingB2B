import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { WhatsAppTrackLink } from "@/components/analytics/WhatsAppTrackLink";
import {
  CONTACT_EMAIL,
  CRM_LOGIN_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_HREF,
} from "@/lib/site";

const navLinks = [
  { href: "/#sistema", label: "El sistema" },
  { href: "/#reporte", label: "El reporte" },
  { href: "/#roi", label: "Rentabilidad" },
  { href: "/#porque", label: "Por qué Xentra" },
  { href: "/#planes", label: "Planes" },
  { href: "/#demo", label: "Agendar demo" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy text-white/75">
      <div className="mx-auto max-w-[1480px] px-4 pb-8 pt-12 sm:px-6 sm:pt-14 lg:px-12 lg:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12">
          <div>
            <Link href="/" aria-label="Xentra CRM, inicio" className="inline-block">
              <Image
                src="/brand/xentra-horizontal-blanco.svg"
                alt="Xentra CRM"
                width={140}
                height={35}
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              El CRM y sistema de captación diseñado para empresas de aging in place en EE. UU.
            </p>
            <p className="mt-4 text-xs text-white/55">
              Un producto y servicio de <b className="font-semibold text-white">SkyWeb Agency</b>
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">
              Navegación
            </h2>
            <ul className="mt-4 space-y-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-white/75 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">
              Plataforma
            </h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={CRM_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-sky"
                >
                  Iniciar sesión en Xentra CRM
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-sky" aria-hidden />
                </a>
              </li>
              <li>
                <Link
                  href="/#demo"
                  className="inline-flex min-h-9 items-center text-sm text-white/75 transition-colors hover:text-white"
                >
                  Prueba gratis de 21 días
                </Link>
              </li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Onboarding y soporte 100% en español
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white/50">
              Contacto
            </h2>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex min-h-10 items-center gap-2.5 text-sm text-white/85 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky" aria-hidden />
                  <span>{CONTACT_EMAIL}</span>
                </a>
              </li>
              <li>
                <WhatsAppTrackLink
                  href={WHATSAPP_HREF}
                  className="inline-flex min-h-10 items-center gap-2.5 text-sm text-white/85 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </WhatsAppTrackLink>
              </li>
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-white/55">
              Atención directa para empresas en EE. UU.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-center text-xs text-white/55 sm:mt-12 md:flex-row md:text-left">
          <p>© 2026 Xentra CRM · SkyWeb Agency. Todos los derechos reservados.</p>
          <nav aria-label="Enlaces legales" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link href="/privacy" className="py-1 transition-colors hover:text-white">
              Política de Privacidad
            </Link>
            <Link href="/terms" className="py-1 transition-colors hover:text-white">
              Términos de Uso
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
