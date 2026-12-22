import type { Metadata } from "next";
import { ApiSdkDocsClient } from "@/components/api-sdk-docs";

export const metadata: Metadata = {
  title: "API & SDK Docs | For Developers | Zoiko Tech",
  description:
    "Explore verified Zoiko Tech API references, SDK guidance, supported versions, and integration resources.",
};

export default function ApiSdkDocsPage() {
  return <ApiSdkDocsClient />;
}
