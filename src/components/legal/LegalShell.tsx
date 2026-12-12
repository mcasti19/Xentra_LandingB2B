import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/sections/Footer";

interface LegalShellProps {
  title: string;
  updatedAt: string;
  children: ReactNode;
}

export function LegalShell({ title, updatedAt, children }: LegalShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Xentra CRM, inicio" className="inline-flex items-center">
            <Image
              src="/brand/xentra-horizontal-blanco.svg"
              alt="Xentra CRM"
              width={132}
              height={33}
              priority
              className="h-7 w-auto sm:h-8"
            />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-white/85 transition-colors hover:bg-white/5 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
            <span>Volver al inicio</span>
          </Link>
        </div>
      </header>

      <section className="bg-navy py-12 text-white sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-sky">Documentación legal</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 text-xs text-white/65 sm:text-sm">Última actualización: {updatedAt}</p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <div className="space-y-8 text-sm leading-relaxed text-ink/90 sm:text-base">{children}</div>
      </main>

      <Footer />
    </div>
  );
}
