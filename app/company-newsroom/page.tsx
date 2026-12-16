import type { Metadata } from "next";
import {
  HeroSection,
  NewsroomFeedSection,
  PressMediaSection,
  CorporateContextSection,
  GetInTouchSection,
} from "@/components/company-newsroom";

export const metadata: Metadata = {
  title: "Newsroom | Zoiko Tech",
  description:
    "Approved company news, announcements and statements from Zoiko Tech — each with its type and date, and linked to the official record.",
};

export default function CompanyNewsroomPage() {
  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-white flex flex-col gap-[50px]">
      <HeroSection />
      <NewsroomFeedSection />
      <PressMediaSection />
      <CorporateContextSection />
      <GetInTouchSection />
    </div>
  );
}
