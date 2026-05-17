"use client";

import { useState } from "react";
import Link from "next/link";
import { formatEur, PRICES } from "@/lib/subscription";

export function Pricing() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const price = billing === "monthly" ? PRICES.monthly : PRICES.yearly;
  const cadence = billing === "monthly" ? "Monat" : "Jahr";

  return (
    <section id="pricing">
      <h2>Preise</h2>
      <p>
        Du kannst Wateraily kostenlos nutzen. Premium fügt persönlichere Funktionen hinzu.
      </p>

      <fieldset style={{ border: "1px solid #d1d5db", padding: "0.5rem 0.75rem", display: "inline-block" }}>
        <legend>Abrechnungszeitraum</legend>
        <label style={{ marginRight: "1rem" }}>
          <input
            type="radio"
            name="billing"
            checked={billing === "monthly"}
            onChange={() => setBilling("monthly")}
          />{" "}
          Monatlich
        </label>
        <label>
          <input
            type="radio"
            name="billing"
            checked={billing === "yearly"}
            onChange={() => setBilling("yearly")}
          />{" "}
          Jährlich (2 Monate gratis)
        </label>
      </fieldset>

      <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "1fr 1fr", marginTop: "1rem" }}>
        <article style={{ border: "1px solid #d1d5db", padding: "1rem" }} aria-label="Free-Plan">
          <h3>Free</h3>
          <p><strong>{formatEur(0)}</strong> — dauerhaft gratis</p>
          <ul>
            <li>Einfaches Tracking &amp; Tagesziel</li>
            <li>Standard-Erinnerungen</li>
            <li>Bis zu 1 Profil</li>
          </ul>
        </article>

        <article style={{ border: "1px solid #d1d5db", padding: "1rem" }} aria-label="Premium-Plan">
          <h3>Premium</h3>
          <p>
            <strong>{formatEur(price)}</strong> / {cadence}
          </p>
          <ul>
            <li>Alles aus Free</li>
            <li>Personalisierter Tagesplan (Wetter + Aktivität)</li>
            <li>Apple Health / Google Fit (opt-in)</li>
            <li>Wochen- &amp; Monatsstatistik, CSV-Export</li>
            <li>Mehrere Profile</li>
          </ul>
          <p><Link href="/account">Plan im Konto ansehen</Link></p>
        </article>
      </div>
    </section>
  );
}
