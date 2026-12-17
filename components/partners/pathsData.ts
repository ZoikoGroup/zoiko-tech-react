export type PartnerPathId = "technology" | "channel" | "strategic";

export interface PartnerPathItem {
  id: PartnerPathId;
  title: string;
  shortSubtitle: string;
  heroIcon: string;
  iconBg: string;
  summary: string;
  whoItsFor: string;
  collaboration: string;
  whatToPrepare: string;
  secondaryLinkLabel: string;
  secondaryLinkHref: string;
  image: string;
  imageAlt: string;
}

export const PARTNER_PATHS: PartnerPathItem[] = [
  {
    id: "technology",
    title: "Technology & integration",
    shortSubtitle: "Integrate, build and extend",
    heroIcon: "/partners/icon-path-tech.svg",
    iconBg: "#E1FAF6",
    summary: "Integrate, build and extend on approved Zoiko technology.",
    whoItsFor:
      "Software, platform and integration teams\nbuilding on or connecting with Zoiko technology.",
    collaboration:
      "Integrations and extensions that use live Zoiko\ndeveloper and technical resources.",
    whatToPrepare:
      "A summary of your product, the integration you\nhave in mind and your technical readiness.",
    secondaryLinkLabel: "Explore developer resources",
    secondaryLinkHref: "/developer-resources",
    image: "/partners/path-technology.webp",
    imageAlt: "Software code illustrating technology integration",
  },
  {
    id: "channel",
    title: "Channel & commercial",
    shortSubtitle: "Collaborate commercially",
    heroIcon: "/partners/icon-path-channel.svg",
    iconBg: "#FBF2E1",
    summary:
      "Commercial collaboration aligned to verified capabilities and clear operating roles.",
    whoItsFor:
      "Commercial and delivery organizations exploring\nstructured collaboration around Zoiko solutions.",
    collaboration:
      "Defined commercial engagement reviewed on\ncapability, market fit and operating readiness.",
    whatToPrepare:
      "An overview of your organization, target markets\nand how your commercial team operates.",
    secondaryLinkLabel: "Explore solutions",
    secondaryLinkHref: "/technology-strategy",
    image: "/partners/path-technology.webp",
    imageAlt: "Commercial collaboration and enterprise delivery",
  },
  {
    id: "strategic",
    title: "Strategic & institutional",
    shortSubtitle: "Research, infrastructure, ecosystem",
    heroIcon: "/partners/icon-path-strategic.svg",
    iconBg: "#E6F0FC",
    summary:
      "Long-term research, infrastructure and ecosystem collaboration with clear governance.",
    whoItsFor:
      "Research institutions, infrastructure providers and\necosystem organizations aligned with Zoiko Tech.",
    collaboration:
      "Joint research, technical exploration and\ninfrastructure alignment governed by formal review.",
    whatToPrepare:
      "Your institutional background, shared focus areas\nand compliance or governance considerations.",
    secondaryLinkLabel: "Explore technology strategy",
    secondaryLinkHref: "/technology-strategy",
    image: "/partners/path-technology.webp",
    imageAlt: "Strategic research and digital infrastructure",
  },
];
