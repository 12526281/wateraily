import { Hero } from "@/components/site/Hero";
import { FeatureGrid } from "@/components/site/FeatureGrid";
import { DrinkLogger } from "@/components/site/DrinkLogger";
import { HowItWorks } from "@/components/site/HowItWorks";
import { Pricing } from "@/components/site/Pricing";
import { Faq } from "@/components/site/Faq";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DrinkLogger />
      <FeatureGrid />
      <HowItWorks />
      <Pricing />
      <Faq />
    </>
  );
}
