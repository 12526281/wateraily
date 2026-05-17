import { Header } from "@/components/chrome/Header";
import { Footer } from "@/components/chrome/Footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="wrap" style={{ padding: "1.5rem 1rem 3rem" }}>
        {children}
      </main>
      <Footer />
    </>
  );
}
