import {
  AboutUs,
  ArtificialIntelligence,
  Assistances,
  BusinessModels,
  EconomicCircuit,
  Experience,
  Hero,
  Marketplace,
} from "@/components/sections";

export default function HomePage() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutUs />
      <BusinessModels />
      <ArtificialIntelligence />
      <Assistances />
      <Marketplace />
      <EconomicCircuit />
      <Experience />
    </main>
  );
}
