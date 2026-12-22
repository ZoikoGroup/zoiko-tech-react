import Image from "next/image";
import Link from "next/link";

const AUDIENCE_CARDS = [
  {
    title: "Technology leaders",
    description: "Modernization and platform direction.",
    cta: "See capabilities",
    href: "#capabilities",
    image: "/technology-saas-solutions/who-tech-leaders.webp",
    icon: "/technology-saas-solutions/icon-who-tech.svg",
  },
  {
    title: "Engineering teams",
    description: "Interfaces, tooling and integration.",
    cta: "See integration",
    href: "#interoperability",
    image: "/technology-saas-solutions/who-engineering-teams.webp",
    icon: "/technology-saas-solutions/icon-who-eng.svg",
  },
  {
    title: "Operations leaders",
    description: "Automation and operating models.",
    cta: "See use cases",
    href: "#use-cases",
    image: "/technology-saas-solutions/who-operations-leaders.webp",
    icon: "/technology-saas-solutions/icon-who-ops.svg",
  },
  {
    title: "Procurement evaluators",
    description: "Fit, evidence and evaluation.",
    cta: "See checklist",
    href: "#checklist",
    image: "/technology-saas-solutions/who-procurement-evaluators.webp",
    icon: "/technology-saas-solutions/icon-who-proc.svg",
  },
];

export default function TechSaasWhoSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Who it’s for
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Choose your starting point
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Four common perspectives. Each jumps to the most relevant part of this page.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex h-[300px] flex-col justify-end overflow-hidden rounded-[22px] bg-[#012226]"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 332px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 25%, rgba(0, 20, 21, 0.92) 100%)",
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

                <h3 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                  {card.title}
                </h3>

                <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                  {card.description}
                </p>

                <div className="mt-[10px] inline-flex items-center gap-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#2FE0C8]">
                  <span>{card.cta}</span>
                  <Image
                    src="/technology-saas-solutions/icon-arrow-mint.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-[20px] w-[20px] transition-transform duration-200 group-hover:translate-x-1"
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
