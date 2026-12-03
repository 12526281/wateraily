"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "wateraily_consent_v1";
const STORAGE_DURATION = 180 * 24 * 60 * 60 * 1000;

export function ConsentBar() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  function save(withAnalytics: boolean) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ necessary: true, analytics: withAnalytics, setAt: new Date().toISOString() }));
    } catch { /* ignore */ }
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="region"
      aria-labelledby="consent-title"
      style={{ position: "fixed", inset: "auto 0 0 0", background: "#fff", borderTop: "1px solid #d1d5db", padding: "1rem", zIndex: 50 }}
    >
      <div className="wrap">
        <p id="consent-title" style={{ fontWeight: 600, margin: 0 }}>Zustimmung zu lokaler Speicherung</p>
        <p style={{ fontSize: "0.875rem", margin: "0.5rem 0" }}>
          Diese Seite nutzt nur technisch notwendigen Browser-Speicher für deine Auswahl hier.
          Reichweitenmessung nur bei aktiver Zustimmung (§ 165 TKG 2021). Details: <Link href="/privacy">Datenschutzerklärung</Link>.
        </p>
        <label style={{ display: "inline-flex", gap: "0.5rem", alignItems: "center", fontSize: "0.875rem" }}>
          <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
          Freiwillige Reichweitenmessung erlauben
        </label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.75rem" }}>
          <button type="button" onClick={() => save(false)}>Nur notwendige</button>
          <button type="button" onClick={() => save(analytics)}>Auswahl speichern</button>
        </div>
      </div>
    </div>
  );
}
