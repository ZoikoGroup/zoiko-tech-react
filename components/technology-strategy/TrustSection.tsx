import Link from "next/link";

const TRUST_CARDS = [
  {
    title: "Responsible AI",
    icon: "/technology-strategy/icon-trust-ai.svg",
    description: (
      <>
        Design, testing and
        <br className="hidden lg:block" /> oversight
      </>
    ),
    href: "/ai-governance-assurance",
  },
  {
    title: "Security",
    icon: "/technology-strategy/icon-trust-security.svg",
    description: (
      <>
        Protecting systems and
        <br className="hidden lg:block" /> data
      </>
    ),
    href: "/security-identity-assurance",
  },
  {
    title: "Privacy",
    icon: "/technology-strategy/icon-trust-privacy.svg",
    description: (
      <>
        How personal data is
        <br className="hidden lg:block" /> handled
      </>
    ),
    href: "/privacy-policy",
  },
  {
    title: "Resilience",
    icon: "/technology-strategy/icon-trust-resilience.svg",
    description: "Continuity and recovery",
    href: "/cybersecurity-resilience",
  },
  {
    title: "Compliance",
    icon: "/technology-strategy/icon-trust-compliance.svg",
    description: (
      <>
        Frameworks, scope and
        <br className="hidden lg:block" /> status
      </>
    ),
    href: "/compliance",
  },
];

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="w-full bg-[#EEFAF8] py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="max-w-[760px] flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Trust &amp; responsible technology
          </p>
          <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            Evidence lives in the Trust Center
          </h2>
          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[28px] text-[#51666A]">
            Each topic links to its current status and scope. Claims without
            evidence aren’t shown.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 lg:grid-cols-5">
          {TRUST_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex flex-col justify-between gap-[11px] rounded-[18px] border border-[#D5E8E6] bg-white p-[22px] transition-colors hover:border-[#1E6E73]/50"
            >
              <div className="flex flex-col gap-[11px]">
                <img
                  src={card.icon}
                  alt=""
                  width={28}
                  height={28}
                  className="shrink-0"
                />
                <h3 className="font-plus-jakarta text-[17px] font-bold leading-tight text-[#0B1F22]">
                  {card.title}
                </h3>
                <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                  {card.description}
                </p>
              </div>

              <span className="pt-[6px] font-poppins text-[14px] font-semibold leading-[1.65] text-[#1E6E73] group-hover:underline">
                View evidence →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
