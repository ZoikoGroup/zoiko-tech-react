import Image from "next/image";
import type { DirectionFilter, PatternTypeFilter } from "./HeroAndSearchSection";

export type PatternCardItem = {
  title: string;
  badge: "Illustrative" | "Reference";
  filterType: PatternTypeFilter;
  description: string;
  protocol: string;
  direction: DirectionFilter;
  typicalUse: string;
  image: string;
  icon: string;
  diagram: string;
};

export const PATTERN_ITEMS: PatternCardItem[] = [
  {
    title: "Request / response API",
    badge: "Illustrative",
    filterType: "Standards-based pattern",
    description:
      "Your system calls Zoiko Tech when it needs data or an action.",
    protocol: "API",
    direction: "Pull",
    typicalUse: "Real-time lookups, user actions",
    image: "/integrations/pattern-request.webp",
    icon: "/integrations/icon-pat-request.svg",
    diagram: "/integrations/diagram-request.svg",
  },
  {
    title: "Webhooks",
    badge: "Illustrative",
    filterType: "Standards-based pattern",
    description: "Zoiko Tech notifies your endpoint when something happens.",
    protocol: "HTTP callbacks",
    direction: "Push",
    typicalUse: "Status changes, notifications",
    image: "/integrations/pattern-webhooks.webp",
    icon: "/integrations/icon-pat-webhooks.svg",
    diagram: "/integrations/diagram-webhooks.svg",
  },
  {
    title: "Batch file exchange",
    badge: "Illustrative",
    filterType: "Standards-based pattern",
    description: "Data moves in scheduled files rather than individual calls.",
    protocol: "File / SFTP",
    direction: "Both",
    typicalUse: "Payroll, reconciliation, reporting",
    image: "/integrations/pattern-batch.webp",
    icon: "/integrations/icon-pat-batch.svg",
    diagram: "/integrations/diagram-batch.svg",
  },
  {
    title: "Event streaming",
    badge: "Illustrative",
    filterType: "Standards-based pattern",
    description: "A continuous flow of events your systems subscribe to.",
    protocol: "Event bus",
    direction: "Push",
    typicalUse: "Analytics, monitoring, audit trails",
    image: "/integrations/pattern-events.webp",
    icon: "/integrations/icon-pat-events.svg",
    diagram: "/integrations/diagram-events.svg",
  },
  {
    title: "Middleware / iPaaS",
    badge: "Reference",
    filterType: "Reference architecture",
    description:
      "A reference architecture where an integration platform sits in between.",
    protocol: "Mixed",
    direction: "Both",
    typicalUse: "Connecting many systems at once",
    image: "/integrations/pattern-middleware.webp",
    icon: "/integrations/icon-pat-middleware.svg",
    diagram: "/integrations/diagram-middleware.svg",
  },
  {
    title: "Identity federation",
    badge: "Reference",
    filterType: "Reference architecture",
    description:
      "A reference architecture for signing in with an existing identity provider.",
    protocol: "SSO standards",
    direction: "Both",
    typicalUse: "Workforce access, enterprise sign-in",
    image: "/integrations/pattern-identity.webp",
    icon: "/integrations/icon-pat-identity.svg",
    diagram: "/integrations/diagram-identity.svg",
  },
];

type PatternLibrarySectionProps = {
  items: PatternCardItem[];
};

export function PatternLibrarySection({ items }: PatternLibrarySectionProps) {
  return (
    <section
      id="patterns"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:10016) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              PATTERN LIBRARY
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Common ways systems connect
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Illustrative patterns to help you plan. Endpoint-level detail lives
            in API &amp; SDK Docs once published.
          </p>
        </div>

        {/* Pattern Cards Grid (#1724:10028) */}
        {items.length > 0 ? (
          <div className="mt-[44px] grid grid-cols-1 gap-x-5 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
            {items.map((pattern) => {
              const isReference = pattern.badge === "Reference";
              return (
                <article
                  key={pattern.title}
                  className="flex flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
                >
                  {/* Top Photo Banner (#1724:10030) */}
                  <div
                    className="relative h-[130px] w-full overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={pattern.image}
                      alt={pattern.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 378px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(1, 34, 38, 0.15) 0%, rgba(1, 34, 38, 0.7) 100%)",
                      }}
                    />

                    {/* Mint Icon Box */}
                    <div className="absolute left-4 top-[68px] flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#2FE0C8] shadow-[0_10px_24px_0_rgba(1,34,38,0.25)]">
                      <img
                        src={pattern.icon}
                        alt=""
                        width={20}
                        height={20}
                        className="h-5 w-5"
                      />
                    </div>

                    {/* Top-Right Pill Badge */}
                    <span
                      className={`absolute right-3 top-3 inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] ${
                        isReference ? "bg-[#FFF3DA]" : "bg-[#E6F6F3]"
                      }`}
                    >
                      <span
                        className={`h-[6px] w-[6px] rounded-[3px] ${
                          isReference ? "bg-[#8A5E00]" : "bg-[#17585C]"
                        }`}
                      />
                      <span
                        className={`font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                          isReference ? "text-[#8A5E00]" : "text-[#17585C]"
                        }`}
                      >
                        {pattern.badge.toUpperCase()}
                      </span>
                    </span>
                  </div>

                  {/* Card Body (#1724:10040) */}
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22]">
                      {pattern.title}
                    </h3>
                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                      {pattern.description}
                    </p>

                    {/* Flow Diagram Box (#1724:10046) */}
                    <div className="py-[6px]">
                      <div className="flex items-center justify-center overflow-hidden rounded-[12px] bg-[#F4FAF9]">
                        <img
                          src={pattern.diagram}
                          alt={`${pattern.title} topology diagram`}
                          width={338}
                          height={135}
                          className="h-auto w-full"
                        />
                      </div>
                    </div>

                    {/* Spec Grid (#1724:10055) */}
                    <dl className="mt-auto grid grid-cols-2 gap-2 border-t-[0.8px] border-[#D5E8E6] pt-3">
                      <div className="flex flex-col">
                        <dt className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                          PROTOCOL
                        </dt>
                        <dd className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#0B1F22]">
                          {pattern.protocol}
                        </dd>
                      </div>
                      <div className="flex flex-col">
                        <dt className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                          DIRECTION
                        </dt>
                        <dd className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#0B1F22]">
                          {pattern.direction}
                        </dd>
                      </div>
                      <div className="col-span-2 flex flex-col">
                        <dt className="font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                          TYPICAL USE
                        </dt>
                        <dd className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#0B1F22]">
                          {pattern.typicalUse}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-[44px] rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-8 text-center">
            <p className="font-[family-name:var(--font-poppins)] text-[15px] text-[#51666A]">
              No illustrative patterns match your current search or filter
              criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
