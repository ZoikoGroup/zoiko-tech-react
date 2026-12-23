import {
  CloudInfraHero,
  CloudModelsSection,
  CloudInfraSections,
  MigrationJourney,
  CloudInfraSuite,
} from "@/components/cloud-infrastructure";

export default function CloudInfrastructurePage() {
  return (
    <main>
      <CloudInfraHero />
      <CloudModelsSection />
      <CloudInfraSections />
      <MigrationJourney />
      <CloudInfraSuite />
    </main>
  );
}
