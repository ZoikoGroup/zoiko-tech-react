import {
  HealthAgeHero,
  HealthAgeSections,
  JourneyTimeline,
  InclusiveDesignPreview,
  HealthAgeSuite,
} from "@/components/healthcare-agetech";

export default function HealthcareAgeTechPage() {
  return (
    <main>
      <HealthAgeHero />
      <HealthAgeSections />
      <JourneyTimeline />
      <InclusiveDesignPreview />
      <HealthAgeSuite />
    </main>
  );
}
