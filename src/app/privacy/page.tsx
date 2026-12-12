import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/LegalShell";
import {
  CONTACT_EMAIL,
  CRM_APP_URL,
  PRIVACY_EMAIL,
  WHATSAPP_DISPLAY,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de Privacidad | Xentra CRM",
  description:
    "Información sobre cómo SkyWeb Agency y Xentra CRM recopilan, protegen y utilizan los datos de contacto comercial enviados en xentracrm.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Política de Privacidad" updatedAt="12 de diciembre de 2026">
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">1. Responsable del tratamiento</h2>
        <p>
          Este sitio web (<b>xentracrm.com</b>) es operado por <b>SkyWeb Agency</b> como portal
          comercial de <b>Xentra CRM</b>. Para cualquier consulta relacionada con privacidad puedes
          escribir a{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`} className="font-semibold text-brand underline">
            {PRIVACY_EMAIL}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">2. Datos que recopilamos</h2>
        <p>
          Cuando solicitas una demostración o información mediante el formulario de contacto,
          recopilamos únicamente los datos comerciales que nos proporcionas: nombre completo, nombre
          de tu empresa, correo electrónico, teléfono, tipo de empresa y, en su caso, parámetros UTM
          de atribución de campaña.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">
          3. Medición y tecnologías publicitarias
        </h2>
        <p>
          Podemos utilizar parámetros de atribución (UTM) y el píxel de medición de Meta para
          evaluar el rendimiento de nuestras campañas publicitarias y registrar eventos de
          conversión (como visitas a la página, envío del formulario o contacto por WhatsApp). Puedes
          limitar o bloquear las cookies de medición en cualquier momento desde la configuración de
          tu navegador.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">4. Finalidad y uso de la información</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Coordinar la demostración de 20 minutos y activar tu prueba gratuita de 21 días.</li>
          <li>Responder consultas comerciales y de soporte enviadas por correo o WhatsApp.</li>
          <li>Evaluar el desempeño de nuestras campañas informativas y canales de adquisición.</li>
        </ul>
        <p>
          <b>No vendemos, alquilamos ni cedemos tus datos personales a terceros</b> con fines
          publicitarios ajenos a SkyWeb Agency y Xentra CRM.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">5. Seguridad y conservación</h2>
        <p>
          La información enviada desde esta página se transmite de forma cifrada mediante HTTPS hacia
          nuestra API oficial y se almacena con controles de acceso restringido. Conservamos los
          registros comerciales únicamente durante el tiempo necesario para atender tu solicitud,
          mantener la relación comercial o cumplir obligaciones legales aplicables en EE. UU.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">
          6. Tus derechos (acceso, rectificación y eliminación)
        </h2>
        <p>
          Puedes solicitar en cualquier momento conocer qué datos tenemos sobre tu empresa,
          actualizarlos o pedir su eliminación definitiva escribiendo a{" "}
          <a href={`mailto:${PRIVACY_EMAIL}`} className="font-semibold text-brand underline">
            {PRIVACY_EMAIL}
          </a>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-bold text-ink sm:text-xl">7. Enlaces externos y contacto</h2>
        <p>
          Este sitio incluye enlaces hacia la aplicación privada (
          <a
            href={CRM_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand underline"
          >
            app.xentracrm.com
          </a>
          ) y nuestro canal de WhatsApp ({WHATSAPP_DISPLAY}). El uso del entorno privado del CRM se
          rige por el acuerdo comercial correspondiente con cada agencia cliente. Para consultas
          generales, contáctanos en{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand underline">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>
    </LegalShell>
  );
}
