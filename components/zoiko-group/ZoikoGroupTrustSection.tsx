import Image from "next/image";
import Link from "next/link";

const TRUST_CARDS = [
  {
    title: "Leadership & governance",
    desc: "How Zoiko Tech is led.",
    href: "/leadership-governance",
    icon: "/zoiko-group/icon-trust-1.svg",
  },
  {
    title: "Security",
    desc: "Zoiko Tech security information.",
    href: "/security",
    icon: "/zoiko-group/icon-trust-2.svg",
  },
  {
    title: "Responsible AI",
    desc: "AI principles and oversight.",
    href: "/responsible-ai",
    icon: "/zoiko-group/icon-trust-3.svg",
  },
  {
    title: "Privacy",
    desc: "Zoiko Tech privacy notice.",
    href: "/privacy",
    icon: "/zoiko-group/icon-trust-4.svg",
  },
];

export function ZoikoGroupTrustSection() {
  return (
    <section id="trust" className="w-full bg-white py-20 lg:py-[96px]">
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Governance, trust &amp; policies
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1F22] sm:text-[42px]">
              Entity-specific by design
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A] lg:pb-1">
            Each link goes to Zoiko Tech’s own policies — a group policy never
            stands in for an entity notice.
          </p>
        </div>

        {/* 4 Policy Cards */}
        <div className="mt-10 grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:mt-[44px] lg:grid-cols-4">
          {TRUST_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group flex min-h-[151.48px] flex-col rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px] transition hover:border-[#1E6E73]/50 hover:shadow-[0_12px_30px_rgba(1,34,38,0.06)]"
            >
              <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-[#012226]">
                <Image
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[1.3] text-[#0B1F22] transition-colors group-hover:text-[#1E6E73]">
                {card.title}
              </h3>
              <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#51666A]">
                {card.desc}
              </p>
            </Link>
          ))}
        </div>

        {/* Dashed News & Milestones Banner */}
        <div className="mt-6 flex flex-col items-start gap-4 rounded-[18px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-[22px] sm:flex-row sm:items-center">
          <Image
            src="/zoiko-group/icon-news-status.svg"
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-[30px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
            <strong className="font-bold">News &amp; milestones.</strong>{" "}
            Group announcements will appear here once dated and attributed. See
            the{" "}
            <Link
              href="/newsroom"
              className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
            >
              Newsroom
            </Link>{" "}
            for Zoiko Tech news.
          </p>
        </div>
      </div>
    </section>
  );
}
