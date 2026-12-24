import Image from "next/image";
import Link from "next/link";

const WORK_STEPS = [
  {
    title: "Discovery",
    description: "Understand goals, constraints and users.",
    image: "/company/co-work-1.webp",
  },
  {
    title: "Architecture",
    description: "Design an approach that fits existing systems.",
    image: "/company/co-work-2.webp",
  },
  {
    title: "Delivery",
    description: "Build and launch with clear responsibilities.",
    image: "/company/co-work-3.webp",
  },
  {
    title: "Operations",
    description: "Run, support and improve over time.",
    image: "/company/co-work-4.webp",
  },
] as const;

const TRUST_CARDS = [
  {
    title: "Security",
    description: "Security program and product security.",
    href: "/security",
    icon: "/company/co-trust-1.svg",
  },
  {
    title: "Responsible AI",
    description: "AI governance, oversight and transparency.",
    href: "/responsible-ai",
    icon: "/company/co-trust-2.svg",
  },
  {
    title: "Responsible Disclosure",
    description: "Report suspected vulnerabilities safely.",
    href: "/responsible-disclosure",
    icon: "/company/co-trust-3.svg",
  },
  {
    title: "Leadership & governance",
    description: "How the company is led and governed.",
    href: "/leadership-and-governance",
    icon: "/company/co-trust-4.svg",
  },
] as const;

export function HowWeWorkAndTrustSection() {
  return (
    <>
      {/* 5. How We Work Section (#1828:7416) */}
      <section
        id="how-we-work"
        className="w-full py-[50px] scroll-mt-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                How we work
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[40px] lg:whitespace-nowrap lg:text-[41px] xl:text-[42px] sm:leading-[47.04px]">
                From discovery to operations
              </h2>
            </div>

            <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              An illustrative engagement model. Commitments and service
              <br className="hidden lg:inline" /> levels come only from
              contracts.
            </p>
          </div>

          <div className="pt-[44px]">
            <ol className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {/* Connecting Horizontal Gradient Bar */}
              <div
                className="pointer-events-none absolute left-[12%] right-[12%] top-[70px] hidden h-[2px] opacity-50 lg:block"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(47, 224, 200, 1) 0%, rgba(30, 110, 115, 1) 100%)",
                }}
                aria-hidden="true"
              />

              {WORK_STEPS.map((item) => (
                <li
                  key={item.title}
                  className="relative z-10 flex flex-col items-center text-center"
                >
                  <div
                    className="relative h-[140px] w-[140px] overflow-hidden rounded-full border-[4.8px] border-white shadow-[0_16px_30px_0_rgba(1,34,38,0.14),0_0_0_2px_rgba(168,221,214,1)]"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="140px"
                      className="object-cover"
                    />
                    <span
                      className="absolute bottom-[-2px] left-1/2 h-[34px] w-[34px] -translate-x-1/2 rounded-full bg-[#012226]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="pt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                    {item.title}
                  </h3>

                  <p className="max-w-[282px] pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 6. Trust & Responsibility Section (#1828:7526) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Trust &amp; responsibility
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                How we handle trust
              </h2>
            </div>

            <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Each topic has its own authoritative destination. No compliance
              <br className="hidden lg:inline" /> certifications are claimed here.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[16px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="flex flex-col gap-[8px] rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#1E6E73]/50"
              >
                <div className="flex h-[46px] w-[46px] items-center justify-center rounded-[12px] bg-[#012226]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="pt-[2px] font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold text-[#0B1F22]">
                  {card.title}
                </h3>

                <p className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#51666A]">
                  {card.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
