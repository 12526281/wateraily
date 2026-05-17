import type { Metadata } from "next";
import { LEGAL } from "@/content/legal";

export const metadata: Metadata = {
  title: "Barrierefreiheitserklärung",
  description:
    "Barrierefreiheitserklärung für Website, Kontoansicht und geplante digitale Vertragsstrecke von Wateraily.",
};

export default function AccessibilityPage() {
  return (
    <article>
      <h1>Barrierefreiheitserklärung</h1>
      <p>
        {LEGAL.companyName} arbeitet daran, die Website und die geplante App so zugänglich wie möglich bereitzustellen.
        Diese Erklärung beschreibt den aktuellen Stand der digitalen Barrierefreiheit.
      </p>
      <p><em>Stand: {LEGAL.stand}</em></p>

      <h2>Geltungsbereich</h2>
      <p>
        Diese Erklärung gilt für die Website <code>{LEGAL.domain}</code>, die Kontoansicht unter
        <code> /account</code> und die geplante digitale Vertragsstrecke für Wateraily Premium.
      </p>
      <p>
        Noch nicht veröffentlichte native iOS- und Android-App-Versionen werden vor Veröffentlichung gesondert geprüft.
      </p>

      <h2>Rechtsgrundlage und Zielstandard</h2>
      <p>
        Wateraily ist ein privates Verbraucherangebot mit geplantem Premium-Abo. Soweit die Dienstleistung unter das
        österreichische Barrierefreiheitsgesetz (BaFG) fällt, orientieren wir uns an dessen Anforderungen für
        digitale Dienstleistungen. Als technischer Zielstandard dient WCAG 2.2 Level AA.
      </p>

      <h2>Stand der Vereinbarkeit</h2>
      <ul>
        <li>
          <strong>Status:</strong> nach Eigenbewertung vereinbar mit WCAG 2.2 Level AA für die vorhandenen Webseiten.
        </li>
        <li>
          <strong>Grundlage:</strong> Die vorhandenen Seiten sind semantisch aufgebaut, tastaturbedienbar und ohne
          zeitkritische oder automatisch startende Inhalte umgesetzt.
        </li>
      </ul>

      <h2>Umgesetzte Maßnahmen</h2>
      <ul>
        <li>Klare Seitenstruktur mit Header, Navigation, Hauptbereich und Footer.</li>
        <li>Skip-Link zum Hauptinhalt auf jeder Seite.</li>
        <li>Sichtbarer Fokus für Tastaturbedienung.</li>
        <li>
          Formularfelder mit Labels, programmatisch verknüpften Fehlermeldungen, Fokusführung zum ersten fehlerhaften
          Feld und Statusmeldung nach erfolgreichem Absenden.
        </li>
        <li>FAQ mit nativen <code>&lt;details&gt;</code>- und <code>&lt;summary&gt;</code>-Elementen.</li>
        <li>Alternativtext für das verwendete Foto.</li>
        <li>Keine automatisch startenden Videos, keine blinkenden Inhalte und keine zeitkritischen Abläufe.</li>
        <li>Deutsche Seitensprache über <code>lang=&quot;de&quot;</code>.</li>
      </ul>

      <h2>Nicht geprüfte künftige Funktionen</h2>
      <p>Folgende Bereiche sind noch nicht Teil dieser Erklärung, weil sie nicht veröffentlicht sind:</p>
      <ul>
        <li>
          native iOS- und Android-App-Versionen;
        </li>
        <li>
          spätere App-Store-, Stripe- oder Mollie-Zahlungsprozesse.
        </li>
      </ul>
      <p>
        Diese Funktionen werden vor Produktivstart gesondert geprüft. Wenn du Informationen oder Funktionen nicht
        nutzen kannst, kontaktiere uns. Wir stellen dir die betroffenen Informationen auf Anfrage in geeigneter Form
        bereit.
      </p>

      <h2>Prüfmethode</h2>
      <p>
        Diese Erklärung wurde auf Basis einer Eigenbewertung erstellt. Geprüft wurden die vorhandenen Seiten mit
        Tastaturbedienung, Browser-Inspektion, Screenreader-Schnelltest und automatisierten Basischecks.
      </p>
      <p>Eine externe Zertifizierung oder ein formales Audit liegt derzeit nicht vor.</p>
      <p>
        Die nächste Überprüfung ist nach größeren Funktionsänderungen, spätestens aber innerhalb von zwölf Monaten
        vorgesehen.
      </p>

      <h2>Technische Grundlage</h2>
      <ul>
        <li>HTML, CSS und JavaScript werden für Struktur, Darstellung und Interaktion verwendet.</li>
        <li>Die Website ist für aktuelle Versionen gängiger Browser ausgelegt.</li>
        <li>Interaktive Funktionen sollen mit Tastatur und assistiven Technologien bedienbar bleiben.</li>
      </ul>

      <h2>Feedback und Kontakt</h2>
      <p>
        Wenn du eine Barriere findest oder Informationen in einer anderen Form brauchst, schreibe bitte an
        <a href={`mailto:${LEGAL.emailA11y}`}> {LEGAL.emailA11y}</a>. Wir antworten in der Regel innerhalb von
        14 Tagen.
      </p>
      <address style={{ fontStyle: "normal" }}>
        {LEGAL.companyName}<br />
        {LEGAL.street}<br />
        {LEGAL.zip} {LEGAL.city}, {LEGAL.country}<br />
        Telefon: <a href={`tel:${LEGAL.phone.replace(/\s+/g, "")}`}>{LEGAL.phone}</a>
      </address>

      <h2>Durchsetzungsverfahren</h2>
      <p>
        Wenn du mit unserer Antwort nicht zufrieden bist und es um eine vom BaFG erfasste Dienstleistung geht, kannst
        du einen Hinweis an die Marktüberwachungsbehörde Digitale Barrierefreiheit richten.
      </p>
      <address style={{ fontStyle: "normal" }}>
        Sozialministeriumservice, Landesstelle Oberösterreich<br />
        Abteilung OÖ6<br />
        Gruberstraße 63<br />
        4021 Linz<br />
        Telefon: <a href="tel:+4373276040">0732/7604-0</a><br />
        Web:{" "}
        <a href="https://www.sozialministeriumservice.at/Marktueberwachung_digitale_Barrierefreiheit/Informationen_fuer_Verbraucherinnen/Kontaktformular_fuer_Hinweisgeberinnen/Kontaktformular-fuer-Hinweisgeber-innen.de.html" rel="noreferrer">
          Kontaktformular für Hinweise
        </a>
      </address>

      <h2>Erstellung der Erklärung</h2>
      <p>
        Diese Erklärung wurde am {LEGAL.stand} erstellt. Grundlage waren die vorhandenen Wateraily-Webseiten, die
        geltenden Projektfunktionen und eine Eigenbewertung nach WCAG 2.2 Level AA.
      </p>
    </article>
  );
}
