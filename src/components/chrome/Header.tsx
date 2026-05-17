import Link from "next/link";

const NAV = [
  { href: "/", label: "Start" },
  { href: "/#features", label: "Funktionen" },
  { href: "/#pricing", label: "Preise" },
  { href: "/account", label: "Konto" },
  { href: "/about", label: "Über uns" },
  { href: "/contact", label: "Kontakt" },
];

export function Header() {
  return (
    <header style={{ borderBottom: "1px solid #d1d5db", padding: "1rem 0" }}>
      <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "baseline", justifyContent: "space-between" }}>
        <Link href="/" style={{ textDecoration: "none", color: "#0b2545" }}>
          <strong>Wateraily</strong>
        </Link>
        <nav aria-label="Hauptnavigation">
          <ul style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", listStyle: "none", margin: 0, padding: 0 }}>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
