"use client";

import { useId, useState } from "react";
import { useSubscription } from "@/lib/subscription";

const QUICK_AMOUNTS = [150, 250, 500];

type DrinkLoggerProps = {
  heading?: string;
  intro?: string;
};

export function DrinkLogger({
  heading = "Heute getrunken",
  intro = "Trage direkt ein, wie viel du gerade getrunken hast.",
}: DrinkLoggerProps) {
  const { state, dispatch } = useSubscription();
  const [amount, setAmount] = useState("250");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const headingId = useId();
  const amountId = useId();
  const hintId = useId();
  const errorId = useId();

  const pct = Math.min(100, Math.round((state.todayMl / state.goalMl) * 100));

  function logAmount(ml: number) {
    dispatch({ type: "logSip", ml });
    setStatus(`${ml} ml eingetragen.`);
    setError("");
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ml = Number.parseInt(amount, 10);

    if (!Number.isFinite(ml) || ml < 1 || ml > 2000) {
      setError("Bitte gib eine Menge zwischen 1 und 2000 ml ein.");
      setStatus("");
      return;
    }

    logAmount(ml);
    setAmount("");
  }

  return (
    <section className="drink-logger" aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      <p>{intro}</p>

      <p>
        {(state.todayMl / 1000).toFixed(1)} L von {(state.goalMl / 1000).toFixed(1)} L Ziel ({pct} %)
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
        aria-label={`Tagesfortschritt ${pct}%`}
        className="drink-logger-progress"
      >
        <div style={{ width: `${pct}%` }} />
      </div>

      <form onSubmit={onSubmit} className="drink-logger-form" noValidate>
        <label htmlFor={amountId}>Getrunkene Menge in ml</label>
        <div className="drink-logger-input-row">
          <input
            id={amountId}
            name="amount"
            type="number"
            inputMode="numeric"
            min={1}
            max={2000}
            step={50}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            aria-describedby={error ? `${hintId} ${errorId}` : hintId}
            aria-invalid={error ? true : undefined}
          />
          <button type="submit">Eintragen</button>
        </div>
        <p id={hintId} className="field-hint">Beispiel: 250 ml für ein Glas Wasser.</p>
        {error && <p id={errorId} role="alert" className="field-error">{error}</p>}
      </form>

      <div className="drink-logger-quick" aria-label="Schnellauswahl">
        {QUICK_AMOUNTS.map((ml) => (
          <button key={ml} type="button" onClick={() => logAmount(ml)}>
            +{ml} ml
          </button>
        ))}
      </div>

      {status && <p role="status" aria-live="polite" className="field-hint">{status}</p>}
      <p>Streak: {state.streakDays} Tage · Nächste Erinnerung: in 32 min.</p>
    </section>
  );
}
