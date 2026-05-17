import Link from "next/link";
import { LEGAL } from "@/content/legal";

export function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #d1d5db", marginTop: "3rem", padding: "1.5rem 0", fontSize: "0.875rem", color: "#374151" }}>
      <div className="wrap">
        <p>© {new Date().getFullYear()} {LEGAL.companyName}. Alle Rechte vorbehalten.</p>
        <p style={{ marginTop: "0.5rem" }}>
          <Link href="/privacy">Datenschutz</Link>{" · "}
          <Link href="/licenses">Lizenzbedingungen</Link>{" · "}
          <Link href="/accessibility">Barrierefreiheit</Link>{" · "}
          <Link href="/imprint">Impressum</Link>
        </p>
      </div>
    </footer>
  );
}
