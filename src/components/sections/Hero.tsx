import { buttonClasses } from "@/components/ui/button";
import { HeroVideo } from "@/components/sections/HeroVideo";

export function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1600px] items-center gap-5 px-4 pt-5 pb-10 sm:gap-7 sm:px-6 sm:py-12 lg:grid-cols-[0.92fr_1.28fr] lg:gap-x-12 lg:gap-y-0 lg:px-12 lg:py-24 xl:gap-x-16 xl:py-28">
        {/* Top block: Badge + Headline */}
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs leading-snug text-white/80 lg:px-4 lg:py-1.5 lg:text-sm">
            CRM + marketing para el sector de aging in place
          </span>
          <h1 className="mt-3 sm:mt-4 lg:mt-5 text-balance text-[1.75rem] font-extrabold leading-[1.08] tracking-tight sm:text-4xl sm:leading-[1.06] lg:text-5xl xl:text-[4rem] xl:leading-[1.04]">
            El único CRM que te dice qué cliente necesita tu servicio primero.
          </h1>
        </div>

        {/* Media block: immediately below Headline on mobile (4:5), full right column on desktop (16:9) */}
        <div className="w-full lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
          <HeroVideo />
        </div>

        {/* Bottom block: Subtitle + CTAs + Trial note */}
        <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
          <p className="mt-1 sm:mt-2 lg:mt-6 max-w-2xl text-base leading-relaxed text-white/75 lg:text-xl lg:leading-relaxed">
            Convierte cada visita en una propuesta lista para firmar. Evalúa la casa, obtén el Fall
            Risk Score y entrega un reporte profesional en minutos.
          </p>
          <div className="mt-5 sm:mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-9 lg:gap-4">
            <a href="#demo" className={buttonClasses({ size: "lg" }, "w-full sm:w-auto")}>
              Quiero ver Xentra en acción
            </a>
            <a
              href="#sistema"
              className={buttonClasses({ variant: "outlineLight", size: "lg" }, "w-full sm:w-auto")}
            >
              Cómo funciona
            </a>
          </div>
          <p className="mt-4 sm:mt-5 text-xs leading-relaxed text-white/60 lg:mt-6 lg:text-sm">
            Prueba gratis de 21 días · Un producto y servicio de{" "}
            <b className="text-white/80">SkyWeb Agency</b>
          </p>
        </div>
      </div>
    </section>
  );
}
