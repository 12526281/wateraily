"use client";

import { DrinkLogger } from "@/components/site/DrinkLogger";
import { formatEur, PRICES, useSubscription } from "@/lib/subscription";

export default function AccountPage() {
  const { state, dispatch } = useSubscription();

  const isPremium = state.plan !== "free";
  const planLabel =
    state.plan === "premium-monthly" ? `Premium · ${formatEur(PRICES.monthly)} / Monat`
    : state.plan === "premium-yearly" ? `Premium · ${formatEur(PRICES.yearly)} / Jahr`
    : "Free";

  return (
    <div>
      <h1>Mein Konto</h1>
      <p>
        Verwalte deinen Plan, passe den Abrechnungszeitraum an und behalte deinen Tagesfortschritt im Blick.
      </p>

      <h2>Aktueller Plan</h2>
      <p>{planLabel}</p>
      <fieldset style={{ border: "1px solid #d1d5db", padding: "0.75rem", maxWidth: "28rem", margin: "1rem auto", textAlign: "left" }}>
        <legend>Plan auswählen</legend>
        <button type="button" onClick={() => dispatch({ type: "cancel" })}>Free</button>{" "}
        <button type="button" onClick={() => dispatch({ type: "subscribe", plan: "premium-monthly" })}>
          Premium monatlich
        </button>{" "}
        <button type="button" onClick={() => dispatch({ type: "subscribe", plan: "premium-yearly" })}>
          Premium jährlich
        </button>
      </fieldset>
      {isPremium && <p>Premium kann laut Lizenzbedingungen monatlich bzw. zum Ende des Jahreszeitraums beendet werden.</p>}

      <h2>Abo-Ablauf</h2>
      <ol>
        <li>Plan auswählen: Free, Premium monatlich oder Premium jährlich.</li>
        <li>Zahlung würde über App-Store, Stripe oder Mollie abgewickelt werden.</li>
        <li>Nach der Bestätigung erscheinen Plan, Laufzeit und Kündigungsmöglichkeit im Konto.</li>
      </ol>

      <DrinkLogger heading="Heute" intro="Hier kannst du deinen Tagesfortschritt auch im Konto anpassen." />

      <h2>Datenschutz-Einstellungen</h2>
      <ul>
        <li>Lokale Speicherung — Standard (immer aktiv).</li>
        <li>Verschlüsselter Cloud-Sync — opt-in für Geräte-Synchronisation.</li>
        <li>Wearable-Daten (Apple Health / Google Fit) — opt-in pro Datenquelle.</li>
      </ul>

      <p>
        <button type="button" onClick={() => dispatch({ type: "reset" })}>Kontoansicht zurücksetzen</button>
      </p>
    </div>
  );
}
