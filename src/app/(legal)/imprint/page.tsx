import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL } from "@/content/legal";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Anbieterkennzeichnung nach § 5 ECG, § 14 UGB sowie Impressum und Offenlegung nach §§ 24, 25 MedienG.",
};

export default function ImprintPage() {
  return (
    <article>
      <h1>Impressum</h1>
      <p>
        Anbieterkennzeichnung nach § 5 E-Commerce-Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB) sowie Impressum
        und Offenlegung nach §§ 24, 25 Mediengesetz (MedienG).
      </p>
      <p><em>Stand: {LEGAL.stand}</em></p>

      <h2>Anbieter nach § 5 ECG</h2>
      <address style={{ fontStyle: "normal" }}>
        <strong>{LEGAL.companyName}</strong><br />
        {LEGAL.street}<br />
        {LEGAL.zip} {LEGAL.city}, {LEGAL.country}
      </address>
      <dl className="legal-facts">
        <div>
          <dt>E-Mail</dt>
          <dd><a href={`mailto:${LEGAL.emailGeneral}`}>{LEGAL.emailGeneral}</a></dd>
        </div>
        <div>
          <dt>Telefon</dt>
          <dd><a href={`tel:${LEGAL.phone.replace(/\s+/g, "")}`}>{LEGAL.phone}</a></dd>
        </div>
        <div>
          <dt>Website</dt>
          <dd><code>https://{LEGAL.domain}</code></dd>
        </div>
        <div>
          <dt>UID-Nummer</dt>
          <dd>{LEGAL.uid}</dd>
        </div>
      </dl>

      <h2>Angaben nach § 14 UGB</h2>
      <dl className="legal-facts">
        <div>
          <dt>Firma</dt>
          <dd>{LEGAL.companyName}</dd>
        </div>
        <div>
          <dt>Rechtsform</dt>
          <dd>Gesellschaft mit beschränkter Haftung (GmbH)</dd>
        </div>
        <div>
          <dt>Sitz</dt>
          <dd>{LEGAL.city}, {LEGAL.country}</dd>
        </div>
        <div>
          <dt>Firmenbuchnummer</dt>
          <dd>{LEGAL.fnNumber}</dd>
        </div>
        <div>
          <dt>Firmenbuchgericht</dt>
          <dd>{LEGAL.fnCourt}</dd>
        </div>
        <div>
          <dt>Vertretungsbefugte Organe</dt>
          <dd>{LEGAL.managers.join("; ")}</dd>
        </div>
      </dl>

      <h2>Gewerbe, Kammer und Aufsicht</h2>
      <dl className="legal-facts">
        <div>
          <dt>Gewerbe</dt>
          <dd>Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik</dd>
        </div>
        <div>
          <dt>Aufsichtsbehörde</dt>
          <dd>Magistratisches Bezirksamt für den 7. Bezirk, Wien</dd>
        </div>
        <div>
          <dt>Kammer</dt>
          <dd>Wirtschaftskammer Wien, Fachgruppe Unternehmensberatung, Buchhaltung und Informationstechnologie (UBIT)</dd>
        </div>
        <div>
          <dt>Berufsrecht</dt>
          <dd>
            Gewerbeordnung 1994 (GewO), abrufbar unter{" "}
            <a href="https://www.ris.bka.gv.at" rel="noreferrer">ris.bka.gv.at</a>
          </dd>
        </div>
      </dl>

      <h2>Preisangaben</h2>
      <p>
        Soweit auf dieser Website Preise angeführt werden, verstehen sie sich für Verbraucher:innen als Bruttopreise
        inklusive Umsatzsteuer. Versandkosten werden, sofern relevant, im Bestellprozess gesondert ausgewiesen.
      </p>

      <h2>Impressum nach § 24 MedienG</h2>
      <dl className="legal-facts">
        <div>
          <dt>Medieninhaber</dt>
          <dd>{LEGAL.companyName}, Anschrift wie oben</dd>
        </div>
        <div>
          <dt>Herausgeber und Verleger</dt>
          <dd>{LEGAL.companyName}</dd>
        </div>
        <div>
          <dt>Hersteller</dt>
          <dd>{LEGAL.companyName}</dd>
        </div>
        <div>
          <dt>Verlags- und Herstellungsort</dt>
          <dd>{LEGAL.city}</dd>
        </div>
        <div>
          <dt>Redaktion</dt>
          <dd>{LEGAL.companyName}, Anschrift wie oben</dd>
        </div>
      </dl>

      <h2>Offenlegung nach § 25 MedienG</h2>
      <dl className="legal-facts">
        <div>
          <dt>Unternehmensgegenstand</dt>
          <dd>
            Entwicklung und Vertrieb einer Smartphone-App für Trinkroutine und digitaler Premium-Dienste.
          </dd>
        </div>
        <div>
          <dt>Beteiligungsverhältnisse</dt>
          <dd>
            Jonas Berger hält 60 % und Tobias Steiner hält 40 % der Anteile an der {LEGAL.companyName}. Es bestehen
            keine stillen Beteiligungen, Treuhandverhältnisse oder Stiftungsbeteiligungen.
          </dd>
        </div>
        <div>
          <dt>Weitere Medienunternehmen</dt>
          <dd>Keine Beteiligungen an anderen Medienunternehmen oder Mediendiensten.</dd>
        </div>
        <div>
          <dt>Blattlinie</dt>
          <dd>
            Information über Wateraily, die App, Premium-Funktionen, Konto- und Kontaktmöglichkeiten sowie rechtliche
            Angaben. Die Website verfolgt keine politische oder weltanschauliche Ausrichtung.
          </dd>
        </div>
      </dl>

      <h2>App-Plattformen</h2>
      <p>
        Anbieter der mobilen Anwendung „Wateraily" ist {LEGAL.companyName}. Apple App Store und Google Play sind
        Distributionsplattformen und nicht Anbieter der App.
      </p>

      <h2>Verbraucherinformation</h2>
      <p>
        Wir sind weder bereit noch verpflichtet, an einem Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
      <p>
        Anfragen zu Bestellungen, Verträgen oder Verbraucherrechten richten Verbraucher:innen bitte direkt an
        <a href={`mailto:${LEGAL.emailLegal}`}> {LEGAL.emailLegal}</a>.
      </p>

      <h2>Haftung und Urheberrecht</h2>
      <p>
        Inhalte dieser Website werden mit Sorgfalt erstellt. Für Richtigkeit, Vollständigkeit und Aktualität kann
        keine Gewähr übernommen werden. Für externe verlinkte Inhalte sind ausschließlich deren Betreiber:innen
        verantwortlich.
      </p>
      <p>
        Alle Inhalte sind urheberrechtlich geschützt. Nutzungsrechte und eine Übersicht verwendeter Medien und
        Lizenzen findest du auf <Link href="/licenses">Lizenzbedingungen</Link>.
      </p>
    </article>
  );
}
