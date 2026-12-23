import Image from "next/image";

const pillarCards = [
  {
    id: "pillar-governance",
    number: "01",
    title: "Governance",
    description:
      "How security is owned, reviewed and improved across the organization.",
    items: [
      "Accountable ownership",
      "Policies and review cycles",
      "Risk management",
    ],
    image: "/security/sec-pillar-gov.webp",
    icon: "/security/sec-pil-gov.svg",
  },
  {
    id: "pillar-identity",
    number: "02",
    title: "Identity & access",
    description:
      "Who can reach which systems and data — and how that’s checked.",
    items: [
      "Least-privilege access",
      "Strong authentication",
      "Access reviews",
    ],
    image: "/security/sec-pillar-iam.webp",
    icon: "/security/sec-pil-iam.svg",
  },
  {
    id: "pillar-data",
    number: "03",
    title: "Data protection",
    description: "How customer data is handled, protected and retained.",
    items: [
      "Protection in transit and at rest",
      "Data minimization",
      "Retention and deletion",
    ],
    image: "/security/sec-pillar-data.webp",
    icon: "/security/sec-pil-data.svg",
  },
  {
    id: "pillar-development",
    number: "04",
    title: "Secure development",
    description:
      "How security is built into the way software is designed and shipped.",
    items: [
      "Secure design review",
      "Code review and testing",
      "Dependency management",
    ],
    image: "/security/sec-pillar-dev.webp",
    icon: "/security/sec-pil-dev.svg",
  },
  {
    id: "pillar-monitoring",
    number: "05",
    title: "Monitoring & response",
    description: "How potential threats are detected and incidents handled.",
    items: [
      "Logging and alerting",
      "Incident handling",
      "Post-incident learning",
    ],
    image: "/security/sec-pillar-mon.webp",
    icon: "/security/sec-pil-mon.svg",
  },
  {
    id: "pillar-resilience",
    number: "06",
    title: "Resilience",
    description:
      "How services are designed to withstand and recover from disruption.",
    items: [
      "Backups and recovery",
      "Redundancy planning",
      "Continuity testing",
    ],
    image: "/security/sec-pillar-res.webp",
    icon: "/security/sec-pil-res.svg",
  },
] as const;

export function SecurityPillarsSection() {
  return (
    <section
      id="pillars"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1731:12000) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              SECURITY PILLARS
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Six domains of practice
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Plain-language summaries first. Specific controls and evidence are
            shown only where they’re verified and published.
          </p>
        </div>

        {/* 3x2 Pillar Cards (#1731:12012) */}
        <div className="mt-[44px] grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {pillarCards.map((card) => (
            <article
              key={card.number}
              id={card.id}
              className="flex min-h-[414.67px] scroll-mt-24 flex-col overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              {/* Top Photo Banner (#1731:12014) */}
              <div
                className="relative h-[160px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 378px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0.1) 0%, rgba(1, 34, 38, 0.75) 100%)",
                  }}
                />
                <span className="absolute left-[18px] top-[14px] font-[family-name:var(--font-poppins)] text-[13px] font-extrabold tracking-[0.12em] text-[#7FF0DD]">
                  {card.number}
                </span>

                {/* Mint 58x58 Icon Square (#1731:12020) */}
                <div className="absolute right-[18px] top-[88px] flex h-[58px] w-[58px] items-center justify-center bg-[#2FE0C8]">
                  <img
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </div>
              </div>

              {/* Card Body (#1731:12023) */}
              <div className="flex flex-1 flex-col gap-[10px] p-[22px]">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                  {card.title}
                </h3>
                <p className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
                  {card.description}
                </p>

                <ul className="flex flex-col gap-[6px] pt-1">
                  {card.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <img
                        src="/security/sec-icon-check-dark.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="mt-[3px] h-[15px] w-[15px] shrink-0"
                      />
                      <span className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-1">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                      PRACTICE AREA · DETAILS PENDING
                    </span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
