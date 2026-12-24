import type { Metadata } from "next";
import {
  NewsroomHeroSection,
  NewsroomAnchorBar,
  NewsroomArchiveSection,
  NewsroomArticleFormatSection,
  NewsroomPressResourcesSection,
  NewsroomUpdatesSection,
  NewsroomFaqRelatedSection,
} from "@/components/newsroom";

export const metadata: Metadata = {
  title: "Newsroom | Company | Zoiko Tech",
  description:
    "This is the official home for Zoiko Tech announcements, press releases and statements. Every article shows its publication date, and corrections are noted openly.",
};

export default function NewsroomPage() {
  return (
    <div className="w-full min-h-screen bg-white">
      <NewsroomHeroSection />
      <NewsroomAnchorBar />
      <NewsroomArchiveSection />
      <NewsroomArticleFormatSection />
      <NewsroomPressResourcesSection />
      <NewsroomUpdatesSection />
      <NewsroomFaqRelatedSection />
    </div>
  );
}
