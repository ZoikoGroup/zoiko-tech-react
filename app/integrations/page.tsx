import type { Metadata } from "next";
import { IntegrationsClient } from "@/components/integrations";

export const metadata: Metadata = {
  title: "Integrations | For Developers | Zoiko Tech",
  description:
    "Explore supported Zoiko Tech integration options, compatibility details, and implementation guidance.",
};

export default function IntegrationsPage() {
  return <IntegrationsClient />;
}
