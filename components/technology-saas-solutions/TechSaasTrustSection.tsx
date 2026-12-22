import Image from "next/image";
import Link from "next/link";

const TRUST_CARDS = [
  {
    title: "Security",
    description: "Security program and product security.",
    note: "Scope varies by product",
    href: "/security",
    icon: "/technology-saas-solutions/icon-trust-security.svg",
  },
  {
    title: "Data responsibilities",
    description: "You own your data; responsibilities are agreed per engagement.",
    note: "Defined in agreements",
    href: "/privacy-policy",
    icon: "/technology-saas-solutions/icon-trust-data.svg",
  },
  {
    title: "AI oversight",
    description: "Automation keeps people involved where outcomes matter.",
    note: "See Responsible AI",
    href: "/responsible-ai",
    icon: "/technology-saas-solutions/icon-trust-ai.svg",
  },
  {
    title: "Continuity",
    description: "Resilience and recovery are designed per product.",
    note: "Not stated as a service level",
    href: "/security",
    icon: "/technology-saas-solutions/icon-trust-continuity.svg",
  },
];

export default function TechSaasTrustSection() {
  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Trust, governance &amp; resilience
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Responsibilities, clearly linked
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Each topic links to its authoritative page. No certifications are implied.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="flex flex-col gap-[10px] rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[24px] transition-colors hover:border-[#1E6E73]/50"
            >
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                <Image
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-[20px] w-[20px]"
                />
              </div>

              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold text-[#0B1F22]">
                {card.title}
              </h3>

              <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                {card.description}
              </p>

              <div className="mt-auto flex flex-col justify-end pt-[4px]">
                <small className="font-[family-name:var(--font-poppins)] text-[12px] font-normal leading-[19.8px] text-[#8A5E00]">
                  {card.note}
                </small>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
