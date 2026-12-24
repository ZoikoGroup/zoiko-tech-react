import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  {
    path: "/technology/cloud-infrastructure",
    title: "Cloud & Infrastructure",
    description: "Cloud and infrastructure architecture and operating model.",
    outcome: "Reliable, scalable foundations",
    audience: "Architects and infrastructure leaders",
    footerText: "Explore Cloud & Infrastructure — coming soon",
    image: "/technology/tech-cat-cloud.webp",
    icon: "/technology/tech-cat-cloud-icon.svg",
  },
  {
    path: "/technology/ai-safety-governance",
    title: "AI Safety & Governance",
    description: "AI risk, assurance and governance technology capabilities.",
    outcome: "Trustworthy, governed AI",
    audience: "Risk, security and AI leaders",
    footerText: "Explore AI Safety & Governance — coming soon",
    image: "/technology/tech-cat-ai.webp",
    icon: "/technology/tech-cat-ai-icon.svg",
  },
] as const;

export function OrientationAndCategoriesSection() {
  return (
    <>
      {/* 2. Orientation Section (#1825:5397) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Orientation
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Two ways to explore
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Start from the technology, or start from the business problem.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] pt-[44px] lg:grid-cols-2">
            {/* Card 1: Explore capabilities */}
            <Link
              href="#technology-categories"
              className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#012226]"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              />
              <Image
                src="/technology/tech-explore-cap.webp"
                alt="Explore capabilities"
                fill
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0, 20, 21, 0.94) 0%, rgba(0, 20, 21, 0.35) 100%)",
                }}
              />

              <div className="relative z-10 max-w-[420px] p-8">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.14em] text-[#2FE0C8]">
                  // CAPABILITIES
                </p>
                <h3 className="pt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[28px] sm:leading-[31.36px]">
                  Explore capabilities
                </h3>
                <p className="pt-[8px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#C4D9D7]">
                  Technology themes, architecture approach and governance — for
                  technical evaluators.
                </p>
                <div className="mt-[14px] inline-flex items-center gap-[6px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[26.4px] text-[#2FE0C8]">
                  <span>Explore below</span>
                  <Image
                    src="/technology/tech-arrow-right-20-mint.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>

            {/* Card 2: Find business solutions */}
            <Link
              href="/solutions"
              className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#012226]"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              />
              <Image
                src="/technology/tech-find-solutions.webp"
                alt="Find business solutions"
                fill
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(0, 20, 21, 0.94) 0%, rgba(0, 20, 21, 0.35) 100%)",
                }}
              />

              <div className="relative z-10 max-w-[420px] p-8">
                <p className="font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.14em] text-[#2FE0C8]">
                  // OUTCOMES
                </p>
                <h3 className="pt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[28px] sm:leading-[31.36px]">
                  Find business solutions
                </h3>
                <p className="pt-[8px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#C4D9D7]">
                  Solution areas organized around business challenges — for
                  business leaders.
                </p>
                <div className="mt-[14px] inline-flex items-center gap-[6px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[26.4px] text-[#2FE0C8]">
                  <span>Go to Solutions</span>
                  <Image
                    src="/technology/tech-arrow-right-20-mint.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Technology Categories Section (#1825:5446) */}
      <section
        id="technology-categories"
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
                Technology categories
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Two confirmed technology themes
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Detail pages will be linked once published. Further themes are
              added only after approval.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[22px] pt-[44px] lg:grid-cols-2">
            {CATEGORIES.map((cat) => (
              <article
                key={cat.path}
                className="flex flex-col overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white"
              >
                {/* Top Photo (#1825:5459) */}
                <div
                  className="relative h-[220px] w-full overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 577px"
                    className="object-cover"
                  />
                  <span className="absolute left-[18px] top-[16px] rounded-[6px] bg-[#001415]/70 px-[10px] py-[6px] font-[family-name:var(--font-mono)] text-[11px] font-bold tracking-[0.12em] text-white">
                    {cat.path}
                  </span>
                </div>

                {/* Body Content (#1825:5464) */}
                <div className="flex flex-1 flex-col justify-between gap-[12px] p-[28px]">
                  <div className="flex flex-col gap-[12px]">
                    <div className="flex items-center gap-[12px]">
                      <Image
                        src={cat.icon}
                        alt=""
                        width={30}
                        height={30}
                        className="shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[26px] sm:leading-[29.12px]">
                        {cat.title}
                      </h3>
                    </div>

                    <p className="font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#51666A]">
                      {cat.description}
                    </p>

                    <dl className="grid grid-cols-[110px_1fr] gap-x-[14px] gap-y-[8px]">
                      <dt className="pt-[2px] font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em] text-[#17585C]">
                        Outcome
                      </dt>
                      <dd className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                        {cat.outcome}
                      </dd>

                      <dt className="pt-[2px] font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-[0.1em] text-[#17585C]">
                        Audience
                      </dt>
                      <dd className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#0B1F22]">
                        {cat.audience}
                      </dd>
                    </dl>
                  </div>

                  {/* Pending Approval Footer (#1825:5483) */}
                  <div className="mt-1 border-t-[0.8px] border-dashed border-[#D5E8E6] pt-[14.8px]">
                    <div className="inline-flex items-center gap-[8px]">
                      <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                        <span className="h-[6px] w-[6px] rounded-full bg-[#8A5E00]" />
                        <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                          Detail page not yet published
                        </span>
                      </span>
                      <Image
                        src="/technology/tech-clock-20.svg"
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-[10px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                      {cat.footerText}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom Approval Note (#1825:5524) */}
          <div className="pt-[18px]">
            <div className="flex items-center gap-[10px] rounded-[16px] border-[1.6px] border-dashed border-[#CDE6E2] bg-transparent px-[22px] py-[18px]">
              <Image
                src="/technology/tech-cat-info-20.svg"
                alt=""
                width={20}
                height={20}
                className="shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                More technology themes will appear here only after product-owner
                approval.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
