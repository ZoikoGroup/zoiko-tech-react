import Image from "next/image";
import Link from "next/link";

const GOV_AREAS = [
  {
    title: "Responsible AI",
    image: "/leadership-and-governance/gov-ai.webp",
    icon: "/leadership-and-governance/icon-tech-ai.svg",
    iconWidth: 24,
    iconHeight: 21,
    description: (
      <>
        AI is designed, tested and
        <br className="hidden lg:block" /> monitored with human
        <br className="hidden lg:block" /> responsibility for
        <br className="hidden lg:block" /> outcomes.
      </>
    ),
    ownerRole: "Accountable AI owner",
    href: "/ai-governance-assurance",
  },
  {
    title: "Security",
    image: "/leadership-and-governance/gov-security.webp",
    icon: "/leadership-and-governance/icon-tech-security.svg",
    iconWidth: 20,
    iconHeight: 21,
    description: (
      <>
        Systems and data are
        <br className="hidden lg:block" /> protected through
        <br className="hidden lg:block" /> defined controls and
        <br className="hidden lg:block" /> review.
      </>
    ),
    ownerRole: "Security leadership",
    href: "/security-identity-assurance",
  },
  {
    title: "Privacy",
    image: "/leadership-and-governance/gov-privacy.webp",
    icon: "/leadership-and-governance/icon-tech-privacy.svg",
    iconWidth: 24,
    iconHeight: 23,
    description: (
      <>
        Personal data is collected
        <br className="hidden lg:block" /> and used only for defined
        <br className="hidden lg:block" /> purposes.
      </>
    ),
    ownerRole: "Privacy leadership",
    href: "/privacy-policy",
  },
  {
    title: "Resilience",
    image: "/leadership-and-governance/gov-resilience.webp",
    icon: "/leadership-and-governance/icon-tech-resilience.svg",
    iconWidth: 24,
    iconHeight: 23,
    description: (
      <>
        Services are planned for
        <br className="hidden lg:block" /> continuity, recovery and
        <br className="hidden lg:block" /> incident response.
      </>
    ),
    ownerRole: "Operations leadership",
    href: "/cybersecurity-resilience",
  },
  {
    title: "Compliance",
    image: "/leadership-and-governance/gov-compliance.webp",
    icon: "/leadership-and-governance/icon-tech-compliance.svg",
    iconWidth: 24,
    iconHeight: 23,
    description: (
      <>
        Obligations are identified,
        <br className="hidden lg:block" /> owned and tracked
        <br className="hidden lg:block" /> against applicable rules.
      </>
    ),
    ownerRole: "Legal & compliance",
    href: "/compliance",
  },
];

export default function TechnologyGovernanceSection() {
  return (
    <section
      id="technology-governance"
      className="w-full bg-white py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="max-w-[760px] flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Technology governance
          </p>
          <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] sm:leading-[47px] tracking-[-0.025em] text-[#0B1F22]">
            Oversight for the technology we build
          </h2>
          <p className="font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A] lg:whitespace-nowrap">
            Each area has an accountable owner role. Evidence and current status live in the Trust
            <br className="hidden lg:block" /> Center.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[14px]">
          {GOV_AREAS.map((area) => (
            <div
              key={area.title}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white"
            >
              <div
                className="relative h-[130px] w-full flex items-end gap-[6px] p-[20px] pb-[10px]"
                style={{
                  background:
                    "linear-gradient(161deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={area.image}
                  alt={area.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 232px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0.1) 0%, rgba(1, 34, 38, 0.72) 100%)",
                  }}
                />
                <img
                  src={area.icon}
                  alt=""
                  width={area.iconWidth}
                  height={area.iconHeight}
                  className="relative z-10 shrink-0"
                />
                <h3 className="relative z-10 font-plus-jakarta text-[13px] font-bold leading-[14.6px] tracking-[-0.025em] text-white whitespace-nowrap">
                  {area.title}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-[10px] px-[20px] pt-[17px] pb-[18px]">
                <div className="flex flex-col gap-[10px]">
                  <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A] lg:tracking-[-0.01em]">
                    {area.description}
                  </p>
                  <div className="border-t border-dashed border-[#D5E8E6] pt-[10px] flex flex-col gap-[2px]">
                    <span className="font-poppins text-[13px] font-semibold leading-[19px] text-[#0B1F22]">
                      Owner role
                    </span>
                    <span className="font-poppins text-[14px] font-normal leading-[21px] text-[#51666A]">
                      {area.ownerRole}
                    </span>
                  </div>
                </div>

                <Link
                  href={area.href}
                  className="h-[49.5px] flex items-center justify-between font-poppins text-[15px] font-semibold leading-[24px] text-[#1E6E73] hover:opacity-80 transition-opacity"
                >
                  <span>View</span>
                  <img
                    src="/leadership-and-governance/icon-arrow-right-teal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
