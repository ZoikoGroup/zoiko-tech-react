import Image from "next/image";
import Link from "next/link";

const domains = [
  {
    tag: "AI",
    image: "/about-zoiko-tech/domain-ai.webp",
    icon: "/about-zoiko-tech/icon-domain-ai.svg",
    title: "Artificial Intelligence",
    description: (
      <>
        Domain-specific artificial intelligence
        <br className="hidden lg:block" /> designed to work inside real
        products and
        <br className="hidden lg:block" /> workflows.
      </>
    ),
    cta: "Explore Artificial Intelligence",
    href: "/artificial-intelligence",
  },
  {
    tag: "INFRASTRUCTURE",
    image: "/about-zoiko-tech/domain-infra.webp",
    icon: "/about-zoiko-tech/icon-domain-infra.svg",
    title: "Digital Infrastructure",
    description: (
      <>
        Cloud and digital infrastructure that other
        <br className="hidden lg:block" /> platforms and services are built on.
      </>
    ),
    cta: "Explore Digital Infrastructure",
    href: "/cloud-digital-infrastructure",
  },
  {
    tag: "PLATFORMS",
    image: "/about-zoiko-tech/domain-platforms.webp",
    icon: "/about-zoiko-tech/icon-domain-platforms.svg",
    title: "Enterprise Platforms",
    description: (
      <>
        Enterprise software for operations,
        <br className="hidden lg:block" /> workforce and business processes.
      </>
    ),
    cta: "Explore Enterprise Platforms",
    href: "/business-operations",
  },
  {
    tag: "COMMUNICATIONS",
    image: "/about-zoiko-tech/domain-comms.webp",
    icon: "/about-zoiko-tech/icon-domain-comms.svg",
    title: "Communications",
    description: (
      <>
        <span className="lg:whitespace-nowrap">
          Communications technology and systems
        </span>
        <br className="hidden lg:block" /> for connecting people and
        organizations.
      </>
    ),
    cta: "Explore Communications",
    href: "/communication-media-infrastructure",
  },
  {
    tag: "FINTECH",
    image: "/about-zoiko-tech/domain-fintech.webp",
    icon: "/about-zoiko-tech/icon-domain-fintech.svg",
    title: "Financial Technology",
    description: (
      <>
        Financial systems for payments, payroll,
        <br className="hidden lg:block" /> billing and related operations.
      </>
    ),
    cta: "Explore Financial Technology",
    href: "/fintech",
  },
  {
    tag: "INDUSTRY",
    image: "/about-zoiko-tech/domain-industry.webp",
    icon: "/about-zoiko-tech/icon-domain-industry.svg",
    title: "Industry Systems",
    description: (
      <>
        Industry platforms shaped around the
        <br className="hidden lg:block" /> needs of specific sectors.
      </>
    ),
    cta: "Explore Industry Systems",
    href: "/industry-platform-systems",
  },
];

export default function TechnologyEstate() {
  return (
    <section
      id="technology-estate"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(230, 247, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[26px] px-6 sm:px-[32px]">
        <div className="flex max-w-[780px] flex-col gap-[12px]">
          <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
            Technology estate
          </span>

          <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            Six domains. One connected estate.
          </h2>

          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A]">
            Zoiko Tech builds across six technology domains that share common
            foundations, so
            <br className="hidden lg:block" /> capabilities can connect rather
            than sit in silos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[22px] pt-[18px] md:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain) => (
            <article
              key={domain.tag}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)]"
            >
              {/* Banner header */}
              <div
                className="relative h-[170px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(165deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={domain.image}
                    alt={domain.title}
                    fill
                    sizes="(min-width: 1024px) 362px, (min-width: 768px) 50vw, 100vw"
                    className="object-cover opacity-55"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(1, 34, 38, 0.1) 68%, rgba(1, 34, 38, 0.75) 100%)",
                    }}
                  />
                </div>

                <span className="absolute right-[14px] top-[14px] z-10 font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7FF0DD]">
                  {domain.tag}
                </span>

                <div className="absolute left-[20px] top-[136px] z-10 flex h-[60px] w-[60px] items-center justify-center rounded-[16px] bg-white shadow-[0px_14px_30px_0px_rgba(1,34,38,0.2)]">
                  <Image
                    src={domain.icon}
                    alt=""
                    width={28}
                    height={28}
                    className="shrink-0"
                  />
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col justify-between px-[22px] pb-[24px] pt-[40px] lg:px-[20px]">
                <div className="flex flex-col gap-[8.9px]">
                  <h3 className="font-plus-jakarta text-[21px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                    {domain.title}
                  </h3>
                  <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#51666A] lg:tracking-[-0.01em]">
                    {domain.description}
                  </p>
                </div>

                <div className="pt-[25.85px]">
                  <Link
                    href={domain.href}
                    className="inline-flex items-center gap-[7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
                  >
                    <span>{domain.cta}</span>
                    <Image
                      src="/about-zoiko-tech/icon-arrow-right.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom architecture link */}
        <div className="flex flex-wrap items-center justify-center gap-[10px]">
          <Image
            src="/about-zoiko-tech/icon-architecture.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <p className="text-center font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
            Architecture detail lives in{" "}
            <Link
              href="/strategy"
              className="inline-flex items-center gap-[7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
            >
              <span>Technology Strategy</span>
              <Image
                src="/about-zoiko-tech/icon-arrow-right.svg"
                alt=""
                width={16}
                height={16}
                className="shrink-0"
              />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
