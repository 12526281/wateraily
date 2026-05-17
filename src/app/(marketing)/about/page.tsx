import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Wateraily: Wiener Start-up für sanfte Trinkroutine. Vision, Team und unsere drei Markenformen mit Nizza-Klassen.",
};

export default function AboutPage() {
  return (
    <article style={{ maxWidth: "48rem" }}>
      <h1>Über uns</h1>
      <p>
        Wateraily wurde 2024 in Wien gegründet — von drei Menschen, die im Alltag eine ruhigere Trinkroutine wollten.
        Unsere Idee: keine Druck-App, sondern ein freundlicher Begleiter, der dich erinnert, wann es passt.
      </p>

      <h2>Team</h2>
      <p>
        Aktuell sind wir zu fünft in einem Co-Working-Space im 7. Bezirk: zwei App-Entwickler:innen, eine
        UX-Designerin, eine Person für Kundenbetreuung und unsere Geschäftsführung. Support auf Deutsch und Englisch.
      </p>

      <h2>Unsere drei Markenformen</h2>
      <p>
        Marken sind das, woran Nutzer:innen uns wiedererkennen. Wir haben drei Markenformen entwickelt und
        in TMview / EUIPO eSearch / Madrid Monitor recherchiert.
      </p>

      <h3>1. Wortmarke „Wateraily"</h3>
      <p>
        Reine Wortmarke ohne Logo-Bezug. Schutz für Buchstabenfolge und Schreibweise, unabhängig von Schriftart
        oder Farbe. Projekt-Recherche: kein offensichtlicher identischer Treffer in den relevanten Klassen. Eine
        verbindliche Markenfreigabe ersetzt diese Recherche nicht.
      </p>
      <p><strong>Nizza-Klassen:</strong></p>
      <ul>
        <li>Klasse 9 — herunterladbare Software, mobile Applikationen.</li>
        <li>Klasse 42 — Bereitstellung von Software als Dienstleistung (SaaS), Cloud-Hosting.</li>
        <li>Klasse 44 — Dienstleistungen im Bereich Gesundheits- und Schönheitspflege im weiteren Sinne (Wellness-/Lifestyle-Informationen).</li>
      </ul>

      <h3>2. Bildmarke: Tropfen geht in Pulslinie über</h3>
      <p>
        <svg viewBox="0 0 160 80" width="160" height="80" aria-label="Bildmarke: Tropfen geht in Pulslinie über">
          <path d="M28 8 C 38 22, 50 36, 50 50 C 50 64, 40 72, 28 72 C 16 72, 6 64, 6 50 C 6 36, 18 22, 28 8 Z" fill="#0369a1" />
          <path d="M54 48 H 70 L 78 28 L 90 68 L 100 38 L 110 56 H 152" stroke="#0369a1" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </p>
      <p>
        Eigenständig grafisches Zeichen ohne Wortbestandteil. Der Tropfen symbolisiert Reinheit und Wasser, die
        Pulslinie steht für Vitalität und Routine — ohne medizinischen Anspruch.
      </p>
      <p><strong>Nizza-Klassen:</strong></p>
      <ul>
        <li>Klasse 9 — Software / App.</li>
        <li>Klasse 44 — Wellness- &amp; Lifestyle-Informationsdienste.</li>
      </ul>

      <h3>3. Farbmarke (angestrebt): Wateraily-Aqua</h3>
      <p>
        <span aria-label="Farbmuster Wateraily-Aqua, HEX 0369A1"
          style={{ display: "inline-block", width: "5rem", height: "3rem", background: "#0369A1", border: "1px solid #d1d5db" }}
        />
      </p>
      <p>
        Ein konkret definierter Farbton — <strong>Wateraily-Aqua, HEX <code>#0369A1</code></strong>
        — der konsistent in Markenkommunikation und App-Icon eingesetzt wird.
      </p>
      <p>
        Reine Farbmarken sind nach EuGH/EUIPO-Praxis nur unter strengen Voraussetzungen
        eintragbar (klare Definition über anerkanntes Farbsystem und Nachweis der Verkehrsdurchsetzung). Wir
        streben die Eintragung mittelfristig an.
      </p>
      <p><strong>Nizza-Klassen (angestrebt):</strong></p>
      <ul>
        <li>Klasse 9 — Software / App.</li>
        <li>Klasse 42 — SaaS.</li>
      </ul>

      <h2>Wie wir Markenrechte Dritter respektieren</h2>
      <ul>
        <li><strong>Wortwahl:</strong> Recherche in TMview, EUIPO eSearch, Madrid Monitor, AT-Markenregister.</li>
        <li><strong>Bildwahl:</strong> Keine Übernahme bekannter Tropfen-/Puls-Kombinationen aus Health-Apps.</li>
        <li><strong>Farbwahl:</strong> Eigener, technisch definierter Aqua-Ton; abschließende Kollisionsprüfung vor Anmeldung.</li>
        <li><strong>Positions- &amp; Formwahl:</strong> Keine angelehnten App-Icon-Geometrien etablierter Mitbewerber.</li>
      </ul>
    </article>
  );
}
