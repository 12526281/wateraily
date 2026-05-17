import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="wrap" style={{ padding: "1.5rem 1rem 3rem", maxWidth: "48rem" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
