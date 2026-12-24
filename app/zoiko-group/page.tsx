import type { Metadata } from "next";
import {
  ZoikoGroupAnchorBar,
  ZoikoGroupContractingSection,
  ZoikoGroupDirectorySection,
  ZoikoGroupFaqSection,
  ZoikoGroupHeroSection,
  ZoikoGroupHierarchySection,
  ZoikoGroupInquirySection,
  ZoikoGroupMissionSection,
  ZoikoGroupPhotoStripSection,
  ZoikoGroupRelationshipSection,
  ZoikoGroupRoleSection,
  ZoikoGroupTrustSection,
} from "@/components/zoiko-group";

export const metadata: Metadata = {
  title: "Zoiko Group | Company | Zoiko Tech",
  description:
    "Zoiko Tech is a Zoiko Group company. Learn how that relationship works — and where Zoiko Tech’s own responsibilities, contracts and support begin.",
};

export default function ZoikoGroupPage() {
  return (
    <main className="w-full overflow-x-clip">
      <ZoikoGroupHeroSection />
      <ZoikoGroupAnchorBar />
      <ZoikoGroupRelationshipSection />
      <ZoikoGroupHierarchySection />
      <ZoikoGroupMissionSection />
      <ZoikoGroupDirectorySection />
      <ZoikoGroupPhotoStripSection />
      <ZoikoGroupRoleSection />
      <ZoikoGroupTrustSection />
      <ZoikoGroupContractingSection />
      <ZoikoGroupFaqSection />
      <ZoikoGroupInquirySection />
    </main>
  );
}
