import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import { CONTACT_EMAIL, PRIVACY_EMAIL, WHATSAPP_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos de Uso | Xentra CRM",
  description:
    "Condiciones generales de acceso y uso del portal comercial xentracrm.com y referencia de los planes de Xentra CRM.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalShell title="Términos de Uso" updatedAt="12 de diciembre de 2026">
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">1. Alcance del sitio</h2>
        <p>
          El sitio <b>xentracrm.com</b> es un portal informativo y comercial operado por{" "}
          <b>SkyWeb Agency</b> para presentar la plataforma <b>Xentra CRM</b> a empresas de
          remodelación y servicios de aging in place en Estados Unidos. Al navegar o enviar tus
          datos en este sitio aceptas estos Términos de Uso.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">
          2. Ejemplos ilustrativos y estimaciones
        </h2>
        <p>
          Las tarjetas de muestra del <b>Fall Risk Score</b>, los tickets promedio por obra y las
          proyecciones de retorno (ROI) mostradas en esta página tienen carácter meramente
          ilustrativo y no garantizan ingresos ni resultados financieros específicos. El Fall Risk
          Score es una herramienta operativa de apoyo para presupuestos de adaptación residencial y
          no sustituye evaluaciones clínicas o médicas profesionales.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">
          3. Planes, prueba gratuita y pauta publicitaria
        </h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Los planes publicados (<b>Xentra Core</b> $297 USD/mes, <b>Xentra Growth</b> $597
            USD/mes y <b>Xentra Scale</b> $997 USD/mes) incluyen prueba gratuita de 21 días y acceso
            al CRM sin límites de usuarios, leads ni almacenamiento durante la fase vigente.
          </li>
          <li>
            En los planes <b>Growth</b> y <b>Scale</b>, el presupuesto diario de pauta publicitaria
            en Meta Ads u otras plataformas corre por cuenta directa del cliente y no está incluido
            en la tarifa mensual de suscripción.
          </li>
          <li>
            La contratación formal del servicio SaaS se rige por el acuerdo de servicio (MSA) y
            facturación correspondiente entre SkyWeb Agency y cada empresa cliente.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">4. Uso aceptable</h2>
        <p>
          Te comprometes a proporcionar información veraz y comercialmente legítima en el formulario
          de solicitud de demo, así como a no realizar envíos automatizados, pruebas de carga no
          autorizadas o intentos de interferir con la disponibilidad del sitio y su API.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">5. Propiedad intelectual</h2>
        <p>
          La marca <b>Xentra CRM</b>, la identidad visual de <b>SkyWeb Agency</b>, los textos,
          diseños, gráficos y código fuente de este sitio son propiedad de sus respectivos
          titulares y no pueden reproducirse o redistribuirse sin autorización previa por escrito.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">6. Contacto</h2>
        <p>
          Si tienes dudas sobre estos términos o sobre nuestros planes, contáctanos en{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand underline">
            {CONTACT_EMAIL}
          </a>
          , por WhatsApp al <b>{WHATSAPP_DISPLAY}</b> o para asuntos legales y de datos en{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`} className="font-semibold text-brand underline">
            {PRIVACY_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
