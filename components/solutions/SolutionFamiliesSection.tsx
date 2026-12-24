import Image from "next/image";

const FAMILIES = [
  {
    id: "family-technology",
    number: "01",
    audience: "For it and technology leaders",
    title: "Technology & SaaS",
    headline: "Modernizing software and the systems around it",
    description: "Software and technology solution exploration.",
    themes: [
      "Software platform capabilities",
      "Integration with existing systems",
      "Scalable cloud delivery",
    ],
    icon: "/solutions/sol-icon-tech-teal.svg",
    image: "/solutions/sol-family-01.webp",
    imagePosition: "left" as const,
    tall: false,
    disclaimer: null,
  },
  {
    id: "family-workforce",
    number: "02",
    audience: "For people and operations leaders",
    title: "Workforce & Productivity",
    headline: "Helping teams spend less time on manual work",
    description: "Workforce workflows and productivity use cases.",
    themes: [
      "Workforce workflows",
      "Time and people processes",
      "Team collaboration",
    ],
    icon: "/solutions/sol-icon-workforce-teal.svg",
    image: "/solutions/sol-family-02.webp",
    imagePosition: "right" as const,
    tall: false,
    disclaimer: null,
  },
  {
    id: "family-operations",
    number: "03",
    audience: "For operations and finance leaders",
    title: "Business Operations",
    headline: "Running core processes more smoothly",
    description: "Operational process and business enablement.",
    themes: [
      "Operational processes",
      "Billing and payments flows",
      "Business reporting",
    ],
    icon: "/solutions/sol-icon-ops-teal.svg",
    image: "/solutions/sol-family-03.webp",
    imagePosition: "left" as const,
    tall: false,
    disclaimer: null,
  },
  {
    id: "family-commerce",
    number: "04",
    audience: "For commerce and customer leaders",
    title: "Customer & Local Commerce",
    headline: "Better customer experiences, online and local",
    description: "Customer engagement and local commerce use cases.",
    themes: [
      "Customer engagement",
      "Local commerce tools",
      "Payments at the point of need",
    ],
    icon: "/solutions/sol-icon-commerce-teal.svg",
    image: "/solutions/sol-family-04.webp",
    imagePosition: "right" as const,
    tall: false,
    disclaimer: null,
  },
  {
    id: "family-healthcare",
    number: "05",
    audience: "For healthcare and care-sector evaluators",
    title: "Healthcare & AgeTech",
    headline: "Supporting care organizations and older adults",
    description: "Healthcare and age-related technology use cases.",
    themes: [
      "Care-team coordination",
      "Accessible experiences for older adults",
      "Administrative workflows",
    ],
    icon: "/solutions/sol-icon-health-teal.svg",
    image: "/solutions/sol-family-05.webp",
    imagePosition: "left" as const,
    tall: true,
    disclaimer:
      "No clinical, diagnostic or medical-device claims are made. Suitability for regulated use requires separate review.",
  },
];

export function SolutionFamiliesSection() {
  return (
    <section
      id="explore-families"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Header Grid (#1825:4224) */}
        <div
          className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]"
        >
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
              Solution families
            </p>
            <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Five areas, built around real needs
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Each area starts with a problem, names who it’s for, and is honest
            about scope. Capability themes are pending product approval.
          </p>
        </div>

        {/* 5 Family Cards (#1825:4236) */}
        <div className="flex flex-col gap-[24px] pt-[44px]">
          {FAMILIES.map((family) => {
            const mediaBlock = (
              <div
                className={`relative min-h-[260px] w-full overflow-hidden ${
                  family.tall ? "lg:min-h-[501.9px]" : "lg:min-h-[425.4px]"
                } ${
                  family.imagePosition === "right" ? "lg:order-2" : "lg:order-1"
                }`}
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={family.image}
                  alt={family.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 588px"
                  className="object-cover"
                />
                <span className="pointer-events-none absolute left-[22px] top-[18px] z-10 font-[family-name:var(--font-plus-jakarta)] text-[52px] font-extrabold leading-none text-white/90 sm:text-[64px]">
                  {family.number}
                </span>
              </div>
            );

            const contentBlock = (
              <div
                className={`flex flex-col justify-center gap-[12px] p-7 sm:p-9 lg:p-[44px] ${
                  family.imagePosition === "right" ? "lg:order-1" : "lg:order-2"
                }`}
              >
                {/* Eyebrow (#1825:4240) */}
                <div className="flex items-center gap-[8px]">
                  <Image
                    src={family.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                    {family.audience}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[34px] sm:leading-[38.08px]">
                  {family.title}
                </h3>

                {/* Subtitle Headline */}
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-semibold leading-[26.1px] text-[#012226]">
                  {family.headline}
                </p>

                {/* Short Description */}
                <p className="font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#51666A]">
                  {family.description}
                </p>

                {/* Capability Theme Pills (#1825:4255) */}
                <div className="flex flex-wrap gap-2 py-1">
                  {family.themes.map((theme) => (
                    <span
                      key={theme}
                      className="inline-flex h-[39.88px] items-center rounded-[10px] border-[0.8px] border-[#D5E8E6] bg-[#EEFAF8] px-[12px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]"
                    >
                      {theme}
                    </span>
                  ))}
                </div>

                {/* Healthcare Specific Amber Notice (#1825:4406) */}
                {family.disclaimer && (
                  <div className="rounded-[10px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[12px] py-[10px]">
                    <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#8A5E00]">
                      {family.disclaimer}
                    </p>
                  </div>
                )}

                {/* Pending Approval Footer (#1825:4262) */}
                <div className="mt-1 border-t-[0.8px] border-dashed border-[#D5E8E6] pt-[16.8px]">
                  <div className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-full bg-[#8A5E00]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                      Capability themes · pending approval
                    </span>
                  </div>

                  <div className="mt-[12px] flex items-center gap-[8px]">
                    <Image
                      src="/solutions/sol-clock-20.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-[#51666A]">
                      Family page not yet published
                    </span>
                  </div>
                </div>
              </div>
            );

            return (
              <article
                key={family.id}
                id={family.id}
                className="scroll-mt-24 grid grid-cols-1 overflow-hidden rounded-[28px] border-[0.8px] border-[#D5E8E6] bg-white lg:grid-cols-2"
              >
                {mediaBlock}
                {contentBlock}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
