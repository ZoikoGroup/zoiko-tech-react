export type DestinationStateId = "G0" | "G1" | "G2" | "G3" | "G4";

export interface DestinationStateConfig {
  id: DestinationStateId;
  label: string;
  dotColor: string;
  badgeBg: string;
  badgeText: string;
  calloutBg: string;
  calloutTextColor: string;
  isLiveLink: boolean;
  rowRemoved: boolean;
  pillTag: string;
  seeingBullets: string[];
  calloutBody: string;
  meaning: string;
  menuFooterShow: string;
  approvedUrl: string;
  ownershipEvidence: string;
  securityApproval: string;
  healthCheck: string;
}

export const DESTINATION_STATES: DestinationStateConfig[] = [
  {
    id: "G0",
    label: "G0 · Unverified",
    dotColor: "#7A5408",
    badgeBg: "#FFF3DC",
    badgeText: "#7A5408",
    calloutBg: "#FFF3DC",
    calloutTextColor: "#7A5408",
    isLiveLink: false,
    rowRemoved: false,
    pillTag: "NOT LINKED",
    seeingBullets: [
      "No live link is rendered.",
      "The label appears as plain text (or is left out, if governance prefers).",
      "Nothing is clickable, so nobody lands on an unapproved site.",
    ],
    calloutBody:
      "No approved destination record yet. The public link is withheld — the label appears as plain text, or is left out.",
    meaning:
      "No approved destination record yet. The public link is withheld — the label appears as plain text, or is left out.",
    menuFooterShow: "Plain text label, or left out (governance choice)",
    approvedUrl: "Not set — pending approval",
    ownershipEvidence: "Pending",
    securityApproval: "Pending",
    healthCheck: "Not run",
  },
  {
    id: "G1",
    label: "G1 · Authorized",
    dotColor: "#0E7C71",
    badgeBg: "#DDF4F2",
    badgeText: "#0E7C71",
    calloutBg: "#DDF4F2",
    calloutTextColor: "#0E7C71",
    isLiveLink: true,
    rowRemoved: false,
    pillTag: "EXTERNAL ↗",
    seeingBullets: [
      "One live anchor renders with the canonical “Zoiko Group” label.",
      "A decorative external arrow signals leaving zoikotech.com.",
      "Goes straight to the verified parent-group destination.",
    ],
    calloutBody:
      "Corporate/Legal and Security approvals are current and the destination is healthy. One live link at every approved placement.",
    meaning:
      "Corporate/Legal and Security approvals are current and the destination is healthy. One live link at every approved placement.",
    menuFooterShow: "Linked label with external arrow",
    approvedUrl: "Verified record active",
    ownershipEvidence: "Verified",
    securityApproval: "Approved",
    healthCheck: "Healthy",
  },
  {
    id: "G2",
    label: "G2 · Degraded",
    dotColor: "#8A4B08",
    badgeBg: "#FDEBD8",
    badgeText: "#8A4B08",
    calloutBg: "#FDEBD8",
    calloutTextColor: "#8A4B08",
    isLiveLink: false,
    rowRemoved: false,
    pillTag: "SUPPRESSED",
    seeingBullets: [
      "Temporary suppression holds the outbound link offline.",
      "Plain text label remains visible without a clickable anchor.",
      "Never reroutes to an unapproved or alternate domain.",
    ],
    calloutBody:
      "Authorized, but health checks flag a problem. Follow the temporary suppression policy — never reroute to another domain.",
    meaning:
      "Authorized, but health checks flag a problem. Follow the temporary suppression policy — never reroute to another domain.",
    menuFooterShow: "Plain text label, or left out (governance choice)",
    approvedUrl: "Temporarily suppressed",
    ownershipEvidence: "Verified",
    securityApproval: "Approved",
    healthCheck: "Degraded — flagged",
  },
  {
    id: "G3",
    label: "G3 · Withdrawn",
    dotColor: "#B3261E",
    badgeBg: "#FDECEA",
    badgeText: "#B3261E",
    calloutBg: "#FDECEA",
    calloutTextColor: "#B3261E",
    isLiveLink: false,
    rowRemoved: true,
    pillTag: "REMOVED",
    seeingBullets: [
      "The outbound row is removed from public menus and the footer.",
      "Pending re-authorization after redirect or ownership review.",
      "Zero live outbound links remain anywhere on the site.",
    ],
    calloutBody:
      "Removed pending re-authorization (for example a redirect or ownership concern). No live link anywhere.",
    meaning:
      "Removed pending re-authorization (for example a redirect or ownership concern). No live link anywhere.",
    menuFooterShow: "Row removed",
    approvedUrl: "Withdrawn pending review",
    ownershipEvidence: "Re-verification required",
    securityApproval: "Suspended",
    healthCheck: "Failed / withdrawn",
  },
  {
    id: "G4",
    label: "G4 · Superseded",
    dotColor: "#1D4F86",
    badgeBg: "#E6F0FC",
    badgeText: "#1D4F86",
    calloutBg: "#E6F0FC",
    calloutTextColor: "#1D4F86",
    isLiveLink: true,
    rowRemoved: false,
    pillTag: "EXTERNAL ↗",
    seeingBullets: [
      "Only the current approved destination record is rendered live.",
      "All menu, drawer, and footer placements switch over together.",
      "The superseded URL remains preserved in audit history.",
    ],
    calloutBody:
      "An earlier URL was replaced. Only the current approved record is used; the old URL stays in audit history.",
    meaning:
      "An earlier URL was replaced. Only the current approved record is used; the old URL stays in audit history.",
    menuFooterShow: "Linked label with external arrow",
    approvedUrl: "Current approved URL active",
    ownershipEvidence: "Verified (current)",
    securityApproval: "Approved",
    healthCheck: "Healthy",
  },
];
