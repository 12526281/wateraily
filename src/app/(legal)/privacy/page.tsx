import type { Metadata } from "next";
import { LEGAL } from "@/content/legal";

type ProcessingItem = {
  purpose: string;
  data: string;
  source?: string;
  basis: string;
  interest?: string;
  storage: string;
  recipients: string;
};

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description:
    "Datenschutzerklärung für Wateraily nach Art. 13 DSGVO mit Übersicht zu Zwecken, Datenarten, Rechtsgrundlagen und Speicherdauer.",
};

const PROCESSING: ProcessingItem[] = [
  {
    purpose: "Website bereitstellen",
    data: "IP-Adresse, Zeitpunkt, angefragte Seite, Browser- und Geräteinformationen",
    basis: "Art. 6 Abs. 1 lit. f DSGVO",
    interest: "Sichere, stabile und fehlerfreie Bereitstellung der Website",
    storage: "Server-Logfiles höchstens 14 Tage",
    recipients: "Hosting-Dienstleister",
  },
  {
    purpose: "Kontaktanfragen beantworten",
    data: "Name optional, E-Mail-Adresse, Anliegen, Nachrichtentext",
    basis: "Art. 6 Abs. 1 lit. b oder lit. f DSGVO",
    interest: "Bearbeitung und Dokumentation eingehender Anfragen",
    storage: "Bis zur Erledigung, längstens 6 Monate",
    recipients: "Mail-Dienstleister als Auftragsverarbeiter",
  },
  {
    purpose: "Premium-Abo verwalten",
    data: "E-Mail-Adresse, gewählter Plan, Laufzeit, Zahlungsstatus, Belege",
    basis: "Art. 6 Abs. 1 lit. b DSGVO; gesetzliche Aufbewahrung nach Art. 6 Abs. 1 lit. c DSGVO",
    storage: "Vertragsdauer; Rechnungsdaten in der Regel 7 Jahre",
    recipients: "App-Store, Stripe oder Mollie, sobald produktiv eingesetzt",
  },
  {
    purpose: "Trinkroutine und Tagesziel berechnen",
    data: "Trinkmenge, Tagesziel, Erinnerungszeiten, Präferenzen, Verlauf",
    basis: "Art. 6 Abs. 1 lit. b DSGVO; bei Gesundheitsbezug zusätzlich Art. 9 Abs. 2 lit. a DSGVO",
    storage: "Standardmäßig lokal bis zur Löschung in der App",
    recipients: "Keine, solange Cloud-Sync nicht aktiviert ist",
  },
  {
    purpose: "Cloud-Sync und Personalisierung",
    data: "Kontodaten, Trinkverlauf, Gerätekennung, Synchronisationsstatus",
    basis: "Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO; bei Gesundheitsbezug Art. 9 Abs. 2 lit. a DSGVO",
    storage: "Bis zum Widerruf, zur Deaktivierung oder zur Kontolöschung",
    recipients: "Cloud-Hosting-Dienstleister",
  },
  {
    purpose: "Wearable-Anbindung",
    data: "Freigegebene Daten aus Apple Health oder Google Fit, z. B. Aktivitätsdaten",
    source: "Aus den von Nutzer:innen aktiv freigegebenen Plattformdaten",
    basis: "Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO; bei Gesundheitsbezug ausdrücklich Art. 9 Abs. 2 lit. a DSGVO",
    storage: "Nur solange die Verbindung aktiv ist; lokal oder im Cloud-Sync nach Auswahl",
    recipients: "Apple oder Google als Plattformanbieter",
  },
  {
    purpose: "Push-Erinnerungen senden",
    data: "Push-Token, Erinnerungsfenster, Geräteplattform",
    basis: "Art. 6 Abs. 1 lit. b DSGVO oder Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO",
    storage: "Bis Push deaktiviert wird oder das Konto gelöscht wird",
    recipients: "Apple Push Notification Service oder Firebase Cloud Messaging",
  },
  {
    purpose: "Newsletter versenden",
    data: "E-Mail-Adresse und Zeitpunkt der Anmeldung",
    basis: "Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO; für elektronische Werbung zusätzlich § 174 TKG 2021",
    storage: "Bis zur Abmeldung oder zum Widerruf der Einwilligung",
    recipients: "Newsletter-Dienstleister, erst nach Aktivierung",
  },
  {
    purpose: "Freiwillige Reichweitenmessung",
    data: "Nutzungsdaten, Seitenaufrufe, Geräte- und Browserinformationen; nach Möglichkeit gekürzt oder aggregiert",
    basis: "Einwilligung nach Art. 6 Abs. 1 lit. a DSGVO und § 165 TKG 2021",
    storage: "Bis zum Widerruf der Einwilligung; Detaildaten nur so kurz wie für die Auswertung erforderlich",
    recipients: "Analytics-Dienstleister, erst nach Aktivierung",
  },
  {
    purpose: "Browser-Speicher für Zustimmung",
    data: "Auswahl und Zeitpunkt im Consent-Banner, gespeichert als wateraily_consent_v1",
    basis: "Technisch notwendige Speicherung nach § 165 TKG 2021; soweit personenbezogen Art. 6 Abs. 1 lit. f DSGVO",
    interest: "Nachweis und Umsetzung der gewählten Datenschutz-Einstellungen",
    storage: "180 Tage ab Auswahl, sofern keine frühere Löschung im Browser erfolgt",
    recipients: "Keine Übermittlung",
  },
];

const PROCESSING_FIELDS = [
  ["Daten", "data"],
  ["Rechtsgrundlage", "basis"],
  ["Speicherdauer", "storage"],
  ["Empfänger", "recipients"],
] as const;

export default function PrivacyPage() {
  return (
    <article>
      <h1>Datenschutzerklärung</h1>
      <p>
        Diese Datenschutzerklärung informiert nach Art. 13 DSGVO darüber, welche personenbezogenen Daten Wateraily
        verarbeitet, zu welchen Zwecken das geschieht und welche Rechte betroffene Personen haben.
      </p>
      <p><em>Stand: {LEGAL.stand}</em></p>

      <h2>Geltungsbereich</h2>
      <p>
        Die Erklärung gilt für die Website <code>{LEGAL.domain}</code>, die Kontoansicht und die geplante Wateraily-App
        für iOS und Android. Einzelne App-Funktionen sind als geplante Verarbeitung beschrieben und werden erst
        relevant, wenn sie produktiv bereitgestellt werden.
      </p>

      <h2>Verantwortliche Stelle</h2>
      <address style={{ fontStyle: "normal" }}>
        {LEGAL.companyName}<br />
        {LEGAL.street}<br />
        {LEGAL.zip} {LEGAL.city}, {LEGAL.country}<br />
        E-Mail: <a href={`mailto:${LEGAL.emailPrivacy}`}>{LEGAL.emailPrivacy}</a><br />
        Telefon: <a href={`tel:${LEGAL.phone.replace(/\s+/g, "")}`}>{LEGAL.phone}</a>
      </address>
      <p>
        Nach derzeitiger Projektannahme wurde kein:e Datenschutzbeauftragte:r benannt. Datenschutzanfragen gehen
        direkt an die oben genannte Kontaktadresse.
      </p>

      <h2>Datenquellen</h2>
      <p>
        Daten stammen grundsätzlich von Nutzer:innen selbst oder aus der technischen Nutzung der Website und App.
        Wearable-Daten werden nur aus Apple Health oder Google Fit übernommen, wenn Nutzer:innen diese Verbindung
        ausdrücklich freigeben.
      </p>

      <h2>Verarbeitungsvorgänge</h2>
      {PROCESSING.map((item) => (
        <section key={item.purpose} className="privacy-processing">
          <h3>{item.purpose}</h3>
          <dl>
            {item.source && (
              <div>
                <dt>Quelle</dt>
                <dd>{item.source}</dd>
              </div>
            )}
            {PROCESSING_FIELDS.map(([label, key]) => (
              <div key={key}>
                <dt>{label}</dt>
                <dd>{item[key]}</dd>
              </div>
            ))}
            {item.interest && (
              <div>
                <dt>Berechtigtes Interesse</dt>
                <dd>{item.interest}</dd>
              </div>
            )}
          </dl>
        </section>
      ))}

      <h2>Besondere Kategorien personenbezogener Daten</h2>
      <p>
        Trinkverhalten, Gewicht, Aktivitätsdaten oder Wearable-Daten können Gesundheitsbezug haben. Solche Daten werden
        nur verarbeitet, wenn dies für die gewählte Funktion erforderlich ist oder wenn eine ausdrückliche Einwilligung
        vorliegt. Eine erteilte Einwilligung kann jederzeit mit Wirkung für die Zukunft widerrufen werden.
      </p>

      <h2>Bereitstellung der Daten</h2>
      <ul>
        <li>Für den Website-Aufruf sind technische Verbindungsdaten erforderlich.</li>
        <li>Für Kontaktanfragen benötigen wir mindestens eine E-Mail-Adresse und eine Nachricht.</li>
        <li>Für Premium-Funktionen benötigen wir Vertrags-, Plan- und Zahlungsinformationen.</li>
        <li>Newsletter, Reichweitenmessung, Wearable-Anbindung und Cloud-Sync sind freiwillig.</li>
        <li>Gesundheits-, Wearable-, Standort- und Cloud-Sync-Daten sind für Basisfunktionen nicht verpflichtend.</li>
      </ul>

      <h2>Empfänger und Drittlandübermittlungen</h2>
      <p>
        Je nach Funktion können Hosting-, Mail-, Zahlungs-, Push-, App-Store-, Cloud- oder Analytics-Dienstleister
        eingebunden werden. Soweit diese Dienstleister als Auftragsverarbeiter handeln, schließen wir Verträge nach
        Art. 28 DSGVO.
      </p>
      <p>
        Eine Übermittlung in Staaten außerhalb der EU/des EWR erfolgt nur, wenn dafür eine DSGVO-Grundlage besteht,
        etwa ein Angemessenheitsbeschluss, Standardvertragsklauseln oder eine ausdrückliche Einwilligung.
      </p>

      <h2>Cookies und lokaler Speicher</h2>
<p>
  Die Website setzt keine Tracking-Cookies.
  Die Auswahl im Consent-Banner wird unter
  <code> wateraily_consent_v1</code> im lokalen
  Browser-Speicher für 180 Tage gespeichert.
  Nach Ablauf dieser Frist wird die Auswahl beim
  nächsten Website-Aufruf gelöscht und die
  Zustimmung erneut abgefragt.
  Reichweitenmessung wird erst nach aktiver
  Einwilligung eingesetzt.
  Newsletter werden nur nach gesonderter
  Anmeldung versendet.
</p>

      <h2>Automatisierte Entscheidungen</h2>
      <p>
        Wateraily trifft keine ausschließlich automatisierten Entscheidungen nach Art. 22 DSGVO, die rechtliche Wirkung
        entfalten oder Nutzer:innen in vergleichbarer Weise erheblich beeinträchtigen. Empfehlungen zur Trinkroutine
        dienen nur als unterstützende Hinweise.
      </p>

      <h2>Sicherheit</h2>
      <p>
        Die Website wird über TLS verschlüsselt übertragen. Für die App sind lokale Speicherung, rollenbeschränkter
        Zugriff, Protokollierung sicherheitsrelevanter Ereignisse und verschlüsselter Cloud-Sync vorgesehen.
      </p>

      <h2>Deine Rechte</h2>
      <ul>
        <li>Auskunft nach Art. 15 DSGVO.</li>
        <li>Berichtigung nach Art. 16 DSGVO.</li>
        <li>Löschung nach Art. 17 DSGVO.</li>
        <li>Einschränkung der Verarbeitung nach Art. 18 DSGVO.</li>
        <li>Datenübertragbarkeit nach Art. 20 DSGVO.</li>
        <li>Widerspruch nach Art. 21 DSGVO.</li>
        <li>Widerruf einer Einwilligung nach Art. 7 Abs. 3 DSGVO.</li>
      </ul>
      <p>
        Bitte richte Anfragen an <a href={`mailto:${LEGAL.emailPrivacy}`}>{LEGAL.emailPrivacy}</a>. Wir beantworten
        Anfragen grundsätzlich innerhalb eines Monats. Bei komplexen Anfragen kann sich die Frist nach den gesetzlichen
        Vorgaben verlängern.
      </p>

      <h2>Beschwerde bei der Aufsichtsbehörde</h2>
      <p>
        Wenn du der Ansicht bist, dass eine Verarbeitung gegen Datenschutzrecht verstößt, kannst du Beschwerde bei der
        österreichischen Datenschutzbehörde erheben.
      </p>
      <address style={{ fontStyle: "normal" }}>
        Österreichische Datenschutzbehörde<br />
        Barichgasse 40-42<br />
        1030 Wien, Österreich<br />
        Telefon: <a href="tel:+431521520">+43 1 52 152-0</a><br />
        E-Mail: <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a><br />
        Web: <a href="https://www.dsb.gv.at" rel="noreferrer">www.dsb.gv.at</a>
      </address>

      <h2>Änderungen</h2>
      <p>
        Diese Datenschutzerklärung wird angepasst, wenn sich Funktionen, Dienstleister, Rechtsgrundlagen oder
        Speicherdauern ändern.
      </p>
    </article>
  );
}
