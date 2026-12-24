import Image from "next/image";
import Link from "next/link";

const DEV_CARDS = [
  {
    title: "API & SDK Docs",
    description: "References for building on Zoiko Tech.",
    href: "/api-sdk-docs",
    image: "/platform-ecosystem/dev-api-docs.webp",
    icon: "/platform-ecosystem/icon-dev-api.svg",
  },
  {
    title: "Integrations",
    description: "Verified catalog and patterns.",
    href: "/integrations",
    image: "/platform-ecosystem/dev-integrations.webp",
    icon: "/platform-ecosystem/icon-dev-integrations.svg",
  },
  {
    title: "Security",
    description: "Product-specific security — no inherited compliance.",
    href: "/security",
    image: "/platform-ecosystem/dev-security.webp",
    icon: "/platform-ecosystem/icon-dev-security.svg",
  },
];

const OUTCOME_CARDS = [
  {
    title: "Technology & SaaS",
    href: "/technology-saas-solutions",
    image: "/platform-ecosystem/sol-tech-saas.webp",
  },
  {
    title: "Workforce & Productivity",
    href: "/workforce-productivity",
    image: "/platform-ecosystem/sol-workforce.webp",
  },
  {
    title: "Business Operations",
    href: "/business-operations",
    image: "/platform-ecosystem/cat-operations.webp",
  },
  {
    title: "Customer & Local Commerce",
    href: "/solutions",
    image: "/platform-ecosystem/sol-customer.webp",
  },
  {
    title: "Healthcare & AgeTech",
    href: "/solutions",
    image: "/platform-ecosystem/sol-healthcare.webp",
  },
];

const AVAILABILITY_CARDS = [
  {
    title: "Regions",
    description: "Not stated here — confirmed per platform.",
    icon: "/platform-ecosystem/icon-avail-regions.svg",
  },
  {
    title: "Prerequisites",
    description: "Listed on each platform page.",
    icon: "/platform-ecosystem/icon-avail-prereq.svg",
  },
  {
    title: "Stage",
    description: "Live, Beta or not confirmed.",
    icon: "/platform-ecosystem/icon-avail-stage.svg",
  },
  {
    title: "Commercial availability",
    description: "Pricing isn’t published here.",
    icon: "/platform-ecosystem/icon-avail-commercial.svg",
  },
];

export default function EcosystemMiddleSections() {
  return (
    <>
      <section id="developers" className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Interoperability &amp; developers
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                Build and connect
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Only published, working resources are linked.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 gap-[16px] md:grid-cols-3">
            {DEV_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group relative flex h-[230px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 448px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.92) 100%)",
                  }}
                />
                <div className="relative z-10 p-[22px]">
                  <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#2FE0C8]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px]"
                    />
                  </div>
                  <h3 className="mt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                    {card.title}
                  </h3>
                  <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7]">
                    {card.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        id="outcomes"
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
                Industries &amp; outcomes
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                From platforms to business needs
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Solution areas explain fit and eligibility limits.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
            {OUTCOME_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-colors hover:border-[#1E6E73]/50"
              >
                <div
                  className="relative h-[110px] w-full"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 264px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-[14px]">
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-bold leading-[1.2] text-[#0B1F22]">
                    {card.title}
                  </h3>
                  <span className="mt-[4px] font-[family-name:var(--font-poppins)] text-[12.5px] font-normal leading-[20.63px] text-[#51666A] group-hover:text-[#1E6E73]">
                    View solution area →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="availability" className="w-full bg-[#001415] py-[50px]">
        <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
                Deployment &amp; availability
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white xl:text-[42px] xl:leading-[47.04px]">
                What to confirm per platform
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
              Regions, prerequisites and commercial availability are shown only
              where approved.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {AVAILABILITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col rounded-[18px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.04] p-[20px]"
              >
                <Image
                  src={card.icon}
                  alt=""
                  width={292}
                  height={34}
                  className="h-[34px] w-full object-contain object-left"
                />
                <h3 className="mt-[10px] font-[family-name:var(--font-poppins)] text-[16px] font-bold leading-[26.4px] text-white">
                  {card.title}
                </h3>
                <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#A9C4C2]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-[20px] flex items-center gap-[12px] rounded-[12px] border-[0.8px] border-[#F2C978]/30 bg-[#F2C978]/[0.08] px-[18px] py-[14px]">
            <Image
              src="/platform-ecosystem/icon-notice-amber.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#F2DDAE]">
              Proof: approved use cases will appear on{" "}
              <Link
                href="/resources"
                className="font-semibold text-[#F2C978] hover:underline"
              >
                Case Studies
              </Link>{" "}
              once permissioned and dated.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
