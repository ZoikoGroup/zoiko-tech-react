import Image from "next/image";
import Link from "next/link";

const MISSION_CARDS = [
  {
    title: "Start with the problem",
    description: "Organize work around real business needs.",
    practice: "In practice: solutions are grouped by challenge",
    icon: "/company/co-mission-1.svg",
  },
  {
    title: "Build responsibly",
    description: "Treat security and AI governance as part of the work.",
    practice: "In practice: dedicated Security and Responsible AI pages",
    icon: "/company/co-mission-2.svg",
  },
  {
    title: "Say only what’s true",
    description: "Claims need an owner, scope and evidence.",
    practice: "In practice: unverified items are labelled",
    icon: "/company/co-mission-3.svg",
  },
  {
    title: "Respect autonomy",
    description: "Help customers and partners choose what fits.",
    practice: "In practice: clear routes, no pressure",
    icon: "/company/co-mission-4.svg",
  },
] as const;

const CAPABILITY_CARDS = [
  {
    title: "Solutions",
    description: "Five solution areas organized around business challenges.",
    cta: "Explore solutions",
    href: "/solutions",
    image: "/company/co-cap-solutions.webp",
  },
  {
    title: "Technology",
    description:
      "Cloud and infrastructure, AI safety and governance, and more.",
    cta: "Explore technology",
    href: "/technology",
    image: "/company/co-cap-tech.webp",
  },
  {
    title: "Developers",
    description: "API & SDK references and integration patterns.",
    cta: "Go to developer docs",
    href: "/api-sdk-docs",
    image: "/company/co-cap-dev.webp",
  },
] as const;

export function MissionAndCapabilitiesSection() {
  return (
    <>
      {/* 3. Mission Section (#1828:7279) */}
      <section className="flex min-h-[545px] w-full items-center bg-[#001415] py-[50px]">
        <div className="mx-auto w-full max-w-[1364px] px-6 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
            {/* Left Copy (#1828:7283) */}
            <div className="w-full max-w-[560px]">
              <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                Mission
              </p>

              <blockquote className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[44px] sm:leading-[48.4px]">
                <span className="block text-white">Engineering the future.</span>
                <span className="block text-[#2FE0C8]">
                  Across borders. At scale.
                </span>
              </blockquote>

              <p className="max-w-[507.6px] pt-[16px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#A9C4C2]">
                Our principles describe how we intend to work. They are
                commitments, not certifications.
              </p>
            </div>

            {/* Right 2x2 Grid (#1828:7297) */}
            <div className="grid w-full max-w-[620.4px] grid-cols-1 gap-[14px] sm:grid-cols-2">
              {MISSION_CARDS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col rounded-[18px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.04] p-[22px]"
                >
                  <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#2FE0C8]/[0.14]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-white">
                    {card.title}
                  </h3>

                  <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
                    {card.description}
                  </p>

                  <p className="pt-[8px] font-[family-name:var(--font-poppins)] text-[12px] italic leading-[19.8px] text-[#F2C978]">
                    {card.practice}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Capabilities at a glance (#1828:7415) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                What we do
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Capabilities at a glance
              </h2>
            </div>

            <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              A quick orientation. Details live on the Solutions and Technology
              <br className="hidden lg:inline" /> pages.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[18px] pt-[44px] md:grid-cols-3">
            {CAPABILITY_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group flex flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="relative h-[160px] w-full shrink-0 overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 422px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between gap-[6px] p-[20px]">
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22]">
                      {card.title}
                    </h3>
                    <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center gap-[6px] pt-[8px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#1E6E73]">
                    <span>{card.cta}</span>
                    <Image
                      src="/company/co-arrow-right-15-teal.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
