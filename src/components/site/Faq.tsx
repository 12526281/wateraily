const FAQS = [
  {
    q: "Speichert Wateraily meine Gesundheitsdaten in der Cloud?",
    a: "Standardmäßig nicht. Daten wie Trinkverhalten, Gewicht und Aktivität bleiben auf deinem Gerät. Erst wenn du Cloud-Sync ausdrücklich aktivierst, werden sie verschlüsselt zwischen deinen Geräten synchronisiert. Details in der Datenschutzerklärung.",
  },
  {
    q: "Ersetzt Wateraily ärztlichen Rat?",
    a: "Nein. Wateraily ist kein Medizinprodukt und stellt keine Diagnosen. Bei gesundheitlichen Beschwerden wende dich an medizinisches Fachpersonal.",
  },
  {
    q: "Wie kündige ich Premium?",
    a: 'Über dein Konto in der App oder unter „Mein Konto" auf der Website. Bei monatlicher Abrechnung bist du ab dem nächsten Abrechnungstag wieder im Free-Plan; im Jahresabo läuft das aktuelle Jahr aus.',
  },
  {
    q: "Funktioniert die App offline?",
    a: "Ja. Tracking, Erinnerungen und Tagesplan laufen offline. Premium-Features wie Wetter-Anpassung benötigen eine Internetverbindung.",
  },
];

export function Faq() {
  return (
    <section>
      <h2>Häufige Fragen</h2>
      {FAQS.map((f, i) => (
        <details key={i} style={{ borderTop: "1px solid #d1d5db", padding: "0.5rem 0" }}>
          <summary style={{ cursor: "pointer", fontWeight: 600 }}>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}
