import type { Metadata } from "next";
import { GroupExternalClient } from "@/components/group-external";

export const metadata: Metadata = {
  title: "Zoiko Group · External Destination | Zoiko Tech",
  description:
    "How the Zoiko Group external destination link works across the Company menu, mobile drawer, footer, and About context at Zoiko Tech.",
};

export default function GroupExternalPage() {
  return <GroupExternalClient />;
}
