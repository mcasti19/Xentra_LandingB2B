import { Check } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PlanItem {
  eyebrow: string;
  name: string;
  price: string;
  description: string;
  features: readonly string[];
  ctaLabel: string;
  featured: boolean;
}

const plans: readonly PlanItem[] = [
  {
    eyebrow: "Si ya tienes leads",
    name: "Xentra Core",
    price: "$297",
    description:
      "CRM completo sin límites de usuarios, leads ni almacenamiento para operar todo tu flujo.",
    features: [
      "Gestión de leads, pipeline y seguimiento por email",
      "Inspección con Fall Risk Score + reporte PDF con tu marca",
      "Cotizaciones en un clic, contratos, hitos y cobros",
      "Modo Campo para técnicos + soporte en español",
    ],
    ctaLabel: "Empezar con Core",
    featured: false,
  },
  {
    eyebrow: "Más elegido · Recomendado",
    name: "Xentra Growth",
    price: "$597",
    description:
      "Todo lo de Core más captación activa de familias calificadas con marketing gestionado.",
    features: [
      "Todo lo incluido en Xentra Core",
      "Landing page de captación propia para tu empresa",
      "Campañas gestionadas en Meta Ads en tu zona",
      "Meta Pixel y Conversions API (CAPI) configurados",
    ],
    ctaLabel: "Empezar con Growth",
    featured: true,
  },
  {
    eyebrow: "Si quieres delegarlo todo",
    name: "Xentra Scale",
    price: "$997",
    description:
      "Todo lo de Growth más gestión mensual de tus redes sociales para fortalecer tu marca.",
    features: [
      "Todo lo incluido en Xentra Growth",
      "Gestión de contenido en 2 plataformas",
      "8 a 12 publicaciones/mes (estáticos, carruseles y reels)",
      "Calendario editorial alineado a tus campañas",
    ],
    ctaLabel: "Empezar con Scale",
    featured: false,
  },
];

export function Plans() {
  return (
    <section id="planes" className="bg-mist py-14 sm:py-20 lg:py-28 xl:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <h2 className="text-balance text-center text-[1.75rem] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-3xl lg:text-5xl">
          Empieza donde estás hoy
        </h2>
        <p className="mx-auto mt-4 sm:mt-5 max-w-3xl text-center text-muted lg:text-lg xl:text-xl">
          Todos los planes incluyen Xentra configurado, el Fall Risk Score con reporte PDF,
          cotizaciones, contratos y seguimiento por email.
        </p>

        <div className="mt-10 sm:mt-12 grid items-stretch gap-5 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {plans.map((p) => (
            <article
              key={p.name}
              className={cn(
                "mx-auto flex w-full max-w-xl flex-col justify-between rounded-2xl p-6 sm:p-7 lg:max-w-none lg:p-8 xl:p-10",
                p.featured
                  ? "bg-navy text-white shadow-xl shadow-navy/20 lg:-my-4 lg:py-10 xl:py-12"
                  : "border border-line bg-white text-ink"
              )}
            >
              <div>
                <p
                  className={cn(
                    "text-xs font-bold uppercase tracking-wider",
                    p.featured ? "text-sky" : "text-muted"
                  )}
                >
                  {p.eyebrow}
                </p>
                <h3 className="mt-2 text-xl font-extrabold lg:text-2xl xl:text-3xl">{p.name}</h3>
                <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-4xl font-extrabold tracking-tight tabular-nums lg:text-5xl">
                    {p.price}
                  </span>
                  <span className={cn("text-sm font-medium", p.featured ? "text-white/70" : "text-muted")}>
                    USD / mes
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-4 text-sm leading-relaxed lg:text-base",
                    p.featured ? "text-white/75" : "text-muted"
                  )}
                >
                  {p.description}
                </p>

                <ul
                  className={cn(
                    "mt-6 space-y-3 border-t pt-6 text-sm leading-relaxed",
                    p.featured ? "border-white/15 text-white/90" : "border-line text-ink/90"
                  )}
                >
                  {p.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          p.featured ? "text-sky" : "text-brand"
                        )}
                        aria-hidden
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#demo"
                className={buttonClasses(
                  { variant: p.featured ? "primary" : "outlineDark", size: "lg" },
                  "mt-8 w-full"
                )}
              >
                {p.ctaLabel}
              </a>
            </article>
          ))}
        </div>

        <p className="mx-auto mt-8 sm:mt-10 max-w-3xl text-center text-xs leading-relaxed text-muted sm:text-sm">
          Todos los planes incluyen prueba gratis de 21 días y CRM sin límites de usuarios, leads ni
          almacenamiento. En Growth y Scale, la inversión diaria en publicidad se paga directamente a Meta.
        </p>
      </div>
    </section>
  );
}
