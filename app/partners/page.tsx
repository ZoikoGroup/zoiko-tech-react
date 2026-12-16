import type { Metadata } from "next";
import { PartnersClient } from "@/components/partners";

export const metadata: Metadata = {
  title: "Partners | Zoiko Tech",
  description:
    "Explore technology, channel and strategic partnership paths with Zoiko Tech designed around verified capabilities and clear operating responsibilities.",
};

export default function PartnersPage() {
  return <PartnersClient />;
}
