import Image from "next/image";
import Link from "next/link";
import { publicPath } from "@/lib/paths";

export function HowItWorks() {
  return (
    <section>
      <h2>So funktioniert Wateraily</h2>
      <ol>
        <li>Onboarding in 90 Sekunden mit wenigen Angaben zu Tagesablauf und Vorlieben.</li>
        <li>Personalisierter Tagesplan (Premium berücksichtigt Wetter und Aktivität).</li>
        <li>Sanfte Push-Erinnerung im Alltag.</li>
      </ol>

      <figure>
        <Image
          src={publicPath("/media/runner-bottle.webp")}
          alt="Person beim Sport"
          width={800}
          height={533}
          style={{ width: "100%", height: "auto", maxWidth: "32rem" }}
        />
        <figcaption style={{ fontSize: "0.8rem", color: "#374151" }}>
          Foto: Unsplash-Lizenz · siehe <Link href="/licenses">Medienliste</Link>
        </figcaption>
      </figure>
    </section>
  );
}
