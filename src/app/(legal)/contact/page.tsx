import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { LEGAL } from "@/content/legal";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Schreibe Wateraily zu App, Abo, Datenschutz oder Support.",
};

export default function ContactPage() {
  return (
    <article>
      <h1>Kontakt</h1>
      <p>
        Fragen zur App, zum Abo oder Feedback? Schreib uns — wir antworten innerhalb von zwei Werktagen.
      </p>

      <h2>Nachricht schreiben</h2>
      <ContactForm />

      <h2>Anschrift</h2>
      <address style={{ fontStyle: "normal" }}>
        {LEGAL.companyName}<br />
        {LEGAL.street}<br />
        {LEGAL.zip} {LEGAL.city}, {LEGAL.country}<br />
        E-Mail: <a href={`mailto:${LEGAL.emailGeneral}`}>{LEGAL.emailGeneral}</a><br />
        Telefon: <a href={`tel:${LEGAL.phone.replace(/\s+/g, "")}`}>{LEGAL.phone}</a>
      </address>
      <p>Mo–Fr 9:00–17:00 (außer an österr. Feiertagen)</p>

      <h2>Spezifische Anliegen</h2>
      <ul>
        <li>Datenschutz: <a href={`mailto:${LEGAL.emailPrivacy}`}>{LEGAL.emailPrivacy}</a></li>
        <li>Recht / Lizenz: <a href={`mailto:${LEGAL.emailLegal}`}>{LEGAL.emailLegal}</a></li>
        <li>Barrierefreiheit: <a href={`mailto:${LEGAL.emailA11y}`}>{LEGAL.emailA11y}</a></li>
      </ul>
    </article>
  );
}
