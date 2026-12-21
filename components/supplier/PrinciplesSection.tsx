import Image from "next/image";
import Link from "next/link";

const principles = [
  {
    title: "Ethical conduct",
    description: "Honest dealing, fair competition and no bribery.",
    image: "/supplier/principle-ethics.webp",
    icon: "/supplier/icon-principle-ethics.svg",
    linkLabel: "Trust Center",
    href: "/trust-center",
  },
  {
    title: "Security",
    description: "Protecting systems and data you may touch.",
    image: "/supplier/principle-security.webp",
    icon: "/supplier/icon-principle-security.svg",
    linkLabel: "Security",
    href: "/cybersecurity",
  },
  {
    title: "Privacy",
    description: "Handling personal data lawfully and carefully.",
    image: "/supplier/principle-privacy.webp",
    icon: "/supplier/icon-principle-privacy.svg",
    linkLabel: "Privacy",
    href: "/privacy-policy",
  },
  {
    title: "Sustainability",
    description: "Considering environmental impact where relevant.",
    image: "/supplier/principle-sustainability.webp",
    icon: "/supplier/icon-principle-sustainability.svg",
    linkLabel: "Sustainability",
    href: "/sustainability",
  },
] as const;

export function PrinciplesSection() {
  return (
    <section
      className="w-full py-[72px] lg:py-[96px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Responsible sourcing
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Principles we expect to share
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            The authoritative versions live in Zoiko Tech’s published policies.
            This page summarizes themes, not commitments.
          </p>
        </div>

        {/* 4 principle cards (#1649:5883) */}
        <div className="grid grid-cols-1 gap-[18px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex min-h-[297.05px] flex-col overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white transition-colors hover:border-[#2FE0C8]"
            >
              <div
                className="relative h-[150px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 281px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col gap-[8px] p-[20px]">
                <div className="flex items-center gap-[10px]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                  <h3 className="font-plus-jakarta text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                    {item.title}
                  </h3>
                </div>

                <p className="font-poppins text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                  {item.description}
                </p>

                <div className="mt-auto flex items-center gap-[8px] pt-[4px]">
                  <span className="font-poppins text-[14px] font-semibold leading-[23.1px] text-[#1E6E73]">
                    {item.linkLabel}
                  </span>
                  <Image
                    src="/supplier/icon-arrow-right-teal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0 transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
