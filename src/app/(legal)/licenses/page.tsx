import type { Metadata } from "next";
import { LEGAL } from "@/content/legal";

export const metadata: Metadata = {
  title: "Lizenzbedingungen",
  description:
    "Lizenzbedingungen, Nutzungsrechte, Haftungsbeschränkungen und Urheberrechtsangaben für Wateraily.",
};

const ASSETS = [
  {
    type: "Foto",
    name: "Person beim Sport",
    file: "/media/runner-bottle.webp",
    location: "Startseite, Abschnitt „So funktioniert Wateraily“",
    author: "Unsplash-Fotograf:in (Foto-ID 1571019613454-1cb2f99b2d8b)",
    source: "unsplash.com",
    license: "Unsplash-Lizenz",
    note: "Lokal als WebP gespeichert; Persönlichkeitsrechte wären vor Produktivbetrieb separat zu prüfen.",
  },
  {
    type: "Schrift",
    name: "Systemschrift",
    file: "src/app/globals.css",
    location: "Globaler CSS-Font-Stack",
    author: "Betriebssysteme",
    source: "system-ui / Segoe UI / Roboto",
    license: "Keine Webfont-Einbindung",
    note: "Es werden keine externen Schriftdateien geladen.",
  },
  {
    type: "SVG",
    name: "Wateraily-Bildmarke",
    file: "src/app/(marketing)/about/page.tsx",
    location: "Seite /about, Abschnitt „Bildmarke“",
    author: "Wateraily GmbH",
    source: "Eigene Erstellung",
    license: "© 2026 Wateraily GmbH",
    note: "Tropfen mit Pulslinie.",
  },
  {
    type: "Texte",
    name: "Redaktionelle und rechtliche Texte",
    file: "src/app/**",
    location: "Website-Seiten",
    author: "Wateraily GmbH",
    source: "Eigene Erstellung",
    license: "© 2026 Wateraily GmbH",
    note: "Für dieses Projekt formuliert.",
  },
];

export default function LicensesPage() {
  return (
    <article>
      <h1>Lizenzbedingungen</h1>
      <p>
        Diese Seite beschreibt, welche Nutzungsrechte bei der Nutzung von Wateraily Free und Wateraily Premium
        erworben werden, welche Rechte bei Wateraily verbleiben und welche Medienlizenzen auf der Website verwendet
        werden.
      </p>
      <p><em>Stand: {LEGAL.stand}</em></p>

      <h2>Erworbene Nutzungsrechte</h2>
      <ul>
        <li>
          <strong>Free:</strong> einfaches, nicht übertragbares Nutzungsrecht für private, nicht-kommerzielle Nutzung.
        </li>
        <li>
          <strong>Premium monatlich:</strong> zusätzliche Funktionen während der laufenden Monatsperiode, monatlich
          kündbar.
        </li>
        <li>
          <strong>Premium jährlich:</strong> zusätzliche Funktionen während der Jahresperiode; Verlängerung nur nach
          den im App-Store bzw. Abo-Prozess angezeigten Bedingungen.
        </li>
        <li>Die App darf auf eigenen mobilen Endgeräten installiert werden. Login-Daten dürfen nicht weitergegeben werden.</li>
        <li>Reverse Engineering ist nur erlaubt, soweit § 40e UrhG dies zwingend zulässt.</li>
      </ul>

      <h2>Rechte, die bei Wateraily verbleiben</h2>
      <ul>
        <li>Source-Code der App und Website.</li>
        <li>Wortmarke, Bildmarke und angestrebte Farbmarke.</li>
        <li>Design des App-Interfaces, der Website und der Markenauftritte.</li>
        <li>Hydrationsprofile, Auswertungslogik, Datenbankstruktur und App-Konzept.</li>
        <li>Texte, Grafiken und Produktabbildungen, soweit nicht anders angegeben.</li>
      </ul>

      <h2>Haftungsbeschränkungen</h2>
      <div style={{ border: "1px solid #d1d5db", padding: "0.75rem", margin: "1rem 0" }}>
        <p><strong>Wateraily ist kein Medizinprodukt.</strong></p>
        <ul>
          <li>Die App ersetzt keine ärztliche Beratung, Untersuchung oder Therapie.</li>
          <li>Die App stellt keine Diagnose und gibt keine verbindlichen medizinischen Empfehlungen.</li>
          <li>
            Für gesundheitliche Folgen durch Überhydration, Unterhydration oder falsch interpretierte Hinweise wird
            im gesetzlich zulässigen Rahmen keine Haftung übernommen.
          </li>
          <li>
            Bei Herz-, Nieren- oder Stoffwechselerkrankungen, Schwangerschaft oder Medikamenten mit Einfluss auf den
            Flüssigkeitshaushalt sollte medizinisches Fachpersonal gefragt werden.
          </li>
        </ul>
      </div>
      <p>
        Wateraily haftet uneingeschränkt bei Vorsatz, grober Fahrlässigkeit und Schäden an Leben, Körper oder
        Gesundheit. Ansprüche nach dem Produkthaftungsgesetz, zwingende Rechte aus dem Konsumentenschutzgesetz und
        Gewährleistungsrechte nach §§ 922 ff ABGB bleiben bestehen.
      </p>
      <p>Im gesetzlich zulässigen Rahmen wird keine Haftung übernommen für:</p>
      <ul>
        <li>nicht zugestellte Push-Nachrichten durch Betriebssystem, Netz oder Drittdienste;</li>
        <li>Datenverlust, wenn zumutbare Sicherungen unterlassen werden;</li>
        <li>Fehlentscheidungen aufgrund unvollständiger oder falsch eingegebener Gesundheits- und Profildaten;</li>
        <li>höhere Gewalt.</li>
      </ul>

      <h2>Medien und Lizenznachweise</h2>
      <div style={{ overflowX: "auto" }}>
        <table className="tbl">
          <caption className="sr-only">Verwendete Medien mit Urheber, Quelle und Lizenz</caption>
          <thead>
            <tr>
              <th scope="col">Art</th>
              <th scope="col">Bezeichnung</th>
              <th scope="col">Datei / Ort</th>
              <th scope="col">Urheber:in</th>
              <th scope="col">Quelle</th>
              <th scope="col">Lizenz</th>
              <th scope="col">Notiz</th>
            </tr>
          </thead>
          <tbody>
            {ASSETS.map((a) => (
              <tr key={`${a.type}-${a.name}`}>
                <td>{a.type}</td>
                <td>{a.name}</td>
                <td>
                  <dl className="asset-location">
                    <dt>Datei</dt>
                    <dd><code>{a.file}</code></dd>
                    <dt>Ort</dt>
                    <dd>{a.location}</dd>
                  </dl>
                </td>
                <td>{a.author}</td>
                <td>{a.source}</td>
                <td>{a.license}</td>
                <td>{a.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Hinweise</h2>
      <p>
        Die Unsplash-Lizenz erlaubt die kostenlose Nutzung, auch kommerziell und mit Bearbeitung. Die Quelle wird
        trotzdem dokumentiert, damit die Herkunft nachvollziehbar bleibt. Abgebildete Marken, Werke oder erkennbare
        Personen können zusätzliche Rechte berühren und müssten vor einem echten Produktivbetrieb gesondert geprüft
        werden.
      </p>
      <p>
        Wenn Inhalte Rechte verletzen, genügt eine E-Mail an
        <a href={`mailto:${LEGAL.emailLegal}`}> {LEGAL.emailLegal}</a>. Wir prüfen die Meldung und entfernen
        rechtswidrige Inhalte.
      </p>
    </article>
  );
}
