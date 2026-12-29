import { buttonClasses } from "@/components/ui/button";
import { HeroVideo } from "@/components/sections/HeroVideo";

export function Hero() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1480px] items-center gap-10 px-4 py-10 sm:gap-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_1.1fr] lg:gap-14 lg:px-12 lg:py-28 xl:py-32">
        <div>
          <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs leading-snug text-white/80 lg:px-4 lg:text-sm">
            CRM + marketing para el sector de aging in place
          </span>
          <h1 className="mt-4 sm:mt-5 text-balance text-[2rem] font-extrabold leading-[1.08] tracking-tight sm:text-5xl sm:leading-[1.05] lg:text-6xl xl:text-[4.5rem]">
            El único CRM que te dice qué cliente necesita tu servicio primero.
          </h1>
          <p className="mt-4 sm:mt-6 max-w-2xl text-base leading-relaxed text-white/75 lg:text-xl lg:leading-relaxed">
            Convierte cada visita en una propuesta lista para firmar. Evalúa la casa, obtén el Fall
            Risk Score y entrega un reporte profesional en minutos.
          </p>
          <div className="mt-7 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-10 lg:gap-4">
            <a href="#demo" className={buttonClasses({ size: "lg" }, "w-full sm:w-auto")}>
              Quiero ver Xentra en acción
            </a>
            <a href="#sistema" className={buttonClasses({ variant: "outlineLight", size: "lg" }, "w-full sm:w-auto")}>
              Cómo funciona
            </a>
          </div>
          <p className="mt-5 sm:mt-6 text-xs leading-relaxed text-white/60 lg:text-sm">
            Prueba gratis de 21 días · Un producto y servicio de{" "}
            <b className="text-white/80">SkyWeb Agency</b>
          </p>
        </div>
        <div className="flex justify-center lg:justify-end">
          <HeroVideo />
        </div>
      </div>
    </section>
  );
}
