import type { Metadata } from "next";
import "./globals.css";
import { SkipLink } from "@/components/chrome/SkipLink";
import { ConsentBar } from "@/components/chrome/ConsentBar";
import { SubscriptionProvider } from "@/lib/subscription";

export const metadata: Metadata = {
  title: { default: "Wateraily — Trinkroutine-App", template: "%s · Wateraily" },
  description: "Wateraily ist eine Smartphone-App für eine regelmäßige Trinkroutine. Aus Wien, Freemium mit Premium-Abo.",
  metadataBase: new URL("https://example.invalid"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body suppressHydrationWarning>
        <SubscriptionProvider>
          <SkipLink />
          {children}
          <ConsentBar />
        </SubscriptionProvider>
      </body>
    </html>
  );
}
