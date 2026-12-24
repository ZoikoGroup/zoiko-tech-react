import type { Metadata } from "next";
import {
  HeroSection,
  SupportIntakeSection,
  PhotoStripSection,
  NextStepsSection,
  FaqAndPortalsSection,
} from "@/components/contact-support";

export const metadata: Metadata = {
  title: "Contact Support | Zoiko Tech",
  description:
    "Tell us what you need help with. Choose a topic and share the details needed to route your request.",
};

export default function ContactSupportPage() {
  return (
    <div className="w-full bg-white">
      <HeroSection />
      <SupportIntakeSection />
      <PhotoStripSection />
      <NextStepsSection />
      <FaqAndPortalsSection />
    </div>
  );
}
