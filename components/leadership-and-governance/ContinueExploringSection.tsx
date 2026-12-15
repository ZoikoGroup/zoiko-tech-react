import Link from "next/link";

const RELATED_LINKS = [
  {
    title: "Technology Strategy",
    subtitle: (
      <>
        How we build and govern
        <br className="hidden lg:block" /> technology
      </>
    ),
    icon: "/leadership-and-governance/icon-related-strategy.svg",
    href: "/strategy",
  },
  {
    title: "Trust Center",
    subtitle: "Security, privacy and compliance",
    icon: "/leadership-and-governance/icon-related-trust.svg",
    href: "/trust-center",
  },
  {
    title: "About Zoiko Tech",
    subtitle: "Who we are",
    icon: "/leadership-and-governance/icon-related-about.svg",
    href: "/about-zoiko-tech",
  },
  {
    title: "Sustainability & Impact",
    subtitle: (
      <>
        Environmental and social
        <br className="hidden lg:block" /> commitments
      </>
    ),
    icon: "/leadership-and-governance/icon-related-sustainability.svg",
    href: "/sustainability",
  },
  {
    title: "Newsroom",
    subtitle: "Announcements",
    icon: "/leadership-and-governance/icon-related-newsroom.svg",
    href: "/media-center",
  },
  {
    title: "Contact Us",
    subtitle: "Reach the right team",
    icon: "/leadership-and-governance/icon-related-contact.svg",
    href: "/contact-us",
  },
];

export default function ContinueExploringSection() {
  return (
    <section className="w-full bg-white pt-[50px] pb-[96px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Related
          </p>
          <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] sm:leading-[47px] tracking-[-0.025em] text-[#0B1F22]">
            Continue exploring
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[14px]">
          {RELATED_LINKS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group min-h-[108.53px] flex items-center gap-[16px] rounded-[18px] border border-[#D5E8E6] bg-white px-[22px] py-[20px] hover:border-[#1E6E73]/50 transition-colors"
            >
              <div className="w-[52px] h-[52px] shrink-0 rounded-[14px] bg-[#012226] flex items-center justify-center">
                <img
                  src={item.icon}
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
              </div>

              <div className="min-w-0 flex-1 flex flex-col gap-[3px]">
                <h3 className="font-plus-jakarta text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#51666A]">
                  {item.title}
                </h3>
                <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                  {item.subtitle}
                </p>
              </div>

              <img
                src="/leadership-and-governance/icon-chevron-right.svg"
                alt=""
                width={18}
                height={20}
                className="shrink-0 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
