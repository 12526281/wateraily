import Link from "next/link";

export function Hero() {
  return (
    <section>
      <h1>Wateraily</h1>
      <p>
        Smartphone-App für eine regelmäßige Trinkroutine. Aus Wien, für iOS und Android.
        Freemium-Modell: Basis-Funktionen gratis, Premium 2,99 € / Monat oder 29,90 € / Jahr.
      </p>
      <p>
        <Link href="#pricing">Zu den Preisen</Link> · <Link href="/account">Zum Konto</Link>
      </p>
      <p style={{ border: "1px solid #d1d5db", padding: "0.75rem", fontSize: "0.9rem" }}>
        Wateraily unterstützt eine regelmäßige Trinkroutine.
        Die App ist kein Medizinprodukt, ersetzt keinen ärztlichen Rat und stellt keine Diagnose.
      </p>
    </section>
  );
}
