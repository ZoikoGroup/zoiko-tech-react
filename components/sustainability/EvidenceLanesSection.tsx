import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type CardType = "metric" | "target" | "methodology" | "policy";

interface EvidenceCard {
  type: CardType;
  title: string;
  body?: ReactNode;
  linkLabel?: string;
  linkHref?: string;
}

interface EvidenceLane {
  id: string;
  image: string;
  icon: string;
  title: ReactNode;
  titleText: string;
  subtitle: ReactNode;
  cards: EvidenceCard[];
}

const lanes: EvidenceLane[] = [
  {
    id: "climate-and-environment",
    image: "/sustainability/lane-climate.webp",
    icon: "/sustainability/icon-lane-climate.svg",
    titleText: "Climate & Environment",
    title: (
      <>
        Climate &amp;
        <br />
        Environment
      </>
    ),
    subtitle: (
      <>
        Energy, emissions, water and waste —
        <br className="hidden lg:inline" /> published only when evidence exists.
      </>
    ),
    cards: [
      {
        type: "metric",
        title: "Greenhouse gas emissions",
      },
      {
        type: "target",
        title: "Climate targets",
        body: (
          <>
            Targets are shown separately from results, with
            <br className="hidden xl:inline" /> baseline and target year.
          </>
        ),
      },
      {
        type: "methodology",
        title: "Emissions methodology",
        body: (
          <>
            How boundaries, estimates and restatements are
            <br className="hidden xl:inline" /> handled.
          </>
        ),
      },
      {
        type: "metric",
        title: "Energy use",
      },
    ],
  },
  {
    id: "people",
    image: "/sustainability/lane-people.webp",
    icon: "/sustainability/icon-lane-people.svg",
    titleText: "People & Workplace",
    title: "People & Workplace",
    subtitle: (
      <>
        Safety, inclusion, development and
        <br className="hidden lg:inline" /> wellbeing — only with a source and
        <br className="hidden lg:inline" /> privacy threshold.
      </>
    ),
    cards: [
      {
        type: "policy",
        title: "Workplace standards",
        body: "Approved people policies, linked when published.",
      },
      {
        type: "metric",
        title: "Workforce data",
      },
      {
        type: "methodology",
        title: "Privacy thresholds",
        body: "Small groups aren’t reported, to protect privacy.",
      },
    ],
  },
  {
    id: "responsible-business",
    image: "/sustainability/lane-responsible.webp",
    icon: "/sustainability/icon-lane-responsible.svg",
    titleText: "Responsible Business",
    title: "Responsible Business",
    subtitle: (
      <>
        Ethics, privacy, security and
        <br className="hidden lg:inline" /> responsible AI — with the Trust
        Center
        <br className="hidden lg:inline" /> as the source of truth.
      </>
    ),
    cards: [
      {
        type: "policy",
        title: "Privacy",
        body: "How personal data is handled.",
        linkLabel: "Trust Center",
        linkHref: "/trust-center",
      },
      {
        type: "policy",
        title: "Security",
        body: "How systems and data are protected.",
        linkLabel: "Trust Center",
        linkHref: "/trust-center",
      },
      {
        type: "policy",
        title: "Responsible AI",
        body: "How AI is designed and governed.",
        linkLabel: "Trust Center",
        linkHref: "/trust-center",
      },
      {
        type: "policy",
        title: "Business ethics",
        body: "Standards of conduct, linked when published.",
        linkLabel: "Leadership & Governance",
        linkHref: "/leadership-and-governance",
      },
    ],
  },
  {
    id: "impact",
    image: "/sustainability/lane-community.webp",
    icon: "/sustainability/icon-lane-community.svg",
    titleText: "Community & Impact",
    title: "Community & Impact",
    subtitle: (
      <>
        Programs shown with inputs, outputs
        <br className="hidden lg:inline" /> and outcomes kept separate.
      </>
    ),
    cards: [
      {
        type: "methodology",
        title: "How impact is reported",
        body: (
          <>
            Inputs, outputs and outcomes are separated; we don’t
            <br className="hidden xl:inline" /> claim causal impact without a
            method.
          </>
        ),
      },
      {
        type: "metric",
        title: "Program outcomes",
      },
    ],
  },
];

const cardMeta: Record<CardType, { label: string; icon: string }> = {
  metric: { label: "Metric", icon: "/sustainability/icon-card-metric.svg" },
  target: { label: "Target", icon: "/sustainability/icon-card-target.svg" },
  methodology: {
    label: "Methodology",
    icon: "/sustainability/icon-card-methodology.svg",
  },
  policy: { label: "Policy", icon: "/sustainability/icon-card-policy.svg" },
};

function renderCard(card: EvidenceCard) {
  const meta = cardMeta[card.type];

  if (card.type === "metric") {
    return (
      <article
        key={card.title}
        className="flex flex-col gap-[6px] rounded-[14px] border border-dashed border-[#D5E8E6] bg-[#FBFDFC] px-[20px] pb-[18px] pt-[21.5px]"
      >
        <div className="flex items-center gap-[8px]">
          <Image src={meta.icon} alt="" width={16} height={16} />
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
            {meta.label}
          </span>
        </div>
        <h4 className="pt-[4px] font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
          {card.title}
        </h4>
        <div className="flex min-h-[48.27px] items-center gap-[10px] rounded-[10px] bg-[#F2F5F6] px-[12px] py-[10px]">
          <span className="font-plus-jakarta text-[20px] font-bold leading-none text-[#9AA8AA]">
            —
          </span>
          <span className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
            No approved data published yet
          </span>
        </div>
      </article>
    );
  }

  if (card.type === "target") {
    return (
      <article
        key={card.title}
        className="flex flex-col gap-[5px] rounded-[14px] border border-[#D3B87A] bg-[#FFFCF4] px-[20px] pb-[20.08px] pt-[21.5px]"
      >
        <div className="flex items-center gap-[8px]">
          <Image src={meta.icon} alt="" width={16} height={16} />
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
            {meta.label}
          </span>
        </div>
        <h4 className="pt-[6px] font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
          {card.title}
        </h4>
        <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
          {card.body}
        </p>
      </article>
    );
  }

  if (card.type === "methodology") {
    return (
      <article
        key={card.title}
        className="flex flex-col gap-[5px] rounded-[14px] border border-[#D5E8E6] bg-[#EEFAF8] px-[20px] pb-[20.08px] pt-[21.5px]"
      >
        <div className="flex items-center gap-[8px]">
          <Image src={meta.icon} alt="" width={16} height={16} />
          <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
            {meta.label}
          </span>
        </div>
        <h4 className="pt-[6px] font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
          {card.title}
        </h4>
        <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
          {card.body}
        </p>
      </article>
    );
  }

  // Policy card with left 4px accent border (#1E6E73)
  return (
    <article
      key={card.title}
      className="flex flex-col gap-[5px] rounded-[14px] border border-[#D5E8E6] border-l-[4px] border-l-[#1E6E73] bg-white px-[20px] pb-[19.31px] pt-[21.5px]"
    >
      <div className="flex items-center gap-[8px]">
        <Image src={meta.icon} alt="" width={16} height={16} />
        <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#51666A]">
          {meta.label}
        </span>
      </div>
      <h4 className="pt-[6px] font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
        {card.title}
      </h4>
      <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
        {card.body}
      </p>
      {card.linkLabel && card.linkHref && (
        <div className="pt-[5px]">
          <Link
            href={card.linkHref}
            className="inline-flex items-center gap-[8px] font-poppins text-[14px] font-semibold leading-[1.65] text-[#1E6E73] hover:underline"
          >
            <span>{card.linkLabel}</span>
            <Image
              src="/sustainability/icon-card-link-arrow.svg"
              alt=""
              width={16}
              height={16}
            />
          </Link>
        </div>
      )}
    </article>
  );
}

export function EvidenceLanesSection() {
  return (
    <section
      className="w-full px-5 py-[50px] sm:px-8 lg:px-[100px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 250, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] lg:px-[32px]">
        {lanes.map((lane, idx) => (
          <div
            key={lane.id}
            id={lane.id}
            className={`scroll-mt-24 flex flex-col items-start gap-[32px] py-[40px] lg:flex-row ${
              idx === 0 ? "" : "border-t border-[#D5E8E6]"
            }`}
          >
            {/* Left lane photo + description */}
            <div className="flex w-full shrink-0 flex-col gap-[16px] lg:w-[280px]">
              <div
                className="relative h-[210px] w-full overflow-hidden rounded-[18px]"
                style={{
                  background:
                    "linear-gradient(157deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={lane.image}
                  alt={lane.titleText}
                  fill
                  sizes="(max-width: 1024px) 100vw, 280px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-[4.95px]">
                <div className="flex items-center gap-[10px]">
                  <Image
                    src={lane.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <h3 className="font-plus-jakarta text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                    {lane.title}
                  </h3>
                </div>
                <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
                  {lane.subtitle}
                </p>
              </div>
            </div>

            {/* Right 2-col card grid */}
            <div className="grid w-full flex-1 grid-cols-1 gap-[14px] md:grid-cols-2">
              {lane.cards.map(renderCard)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
