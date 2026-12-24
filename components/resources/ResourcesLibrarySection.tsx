import Image from "next/image";
import Link from "next/link";

const DESTINATION_PILLS = [
  {
    label: "Solutions",
    href: "/solutions",
    icon: "/resources/res-btn-solutions.svg",
  },
  {
    label: "Technology",
    href: "/technology",
    icon: "/resources/res-btn-tech.svg",
  },
  {
    label: "Support",
    href: "/help-support",
    icon: "/resources/res-btn-support.svg",
  },
] as const;

const FILTER_ROWS = ["Type", "Topic", "Solution", "Audience"] as const;

const PLANNED_TYPES = [
  {
    title: "Guides",
    description: "Practical how-tos for solutions.",
    image: "/resources/res-cat-guides.webp",
    icon: "/resources/res-card-guides-teal.svg",
  },
  {
    title: "Reports",
    description: "Deeper research and analysis.",
    image: "/resources/res-cat-reports.webp",
    icon: "/resources/res-card-reports-teal.svg",
  },
  {
    title: "Articles",
    description: "Insights and explainers.",
    image: "/resources/res-cat-articles.webp",
    icon: "/resources/res-card-articles-teal.svg",
  },
  {
    title: "Videos & webinars",
    description: "Watch-and-learn sessions.",
    image: "/resources/res-cat-videos.webp",
    icon: "/resources/res-card-videos-teal.svg",
  },
] as const;

export function ResourcesLibrarySection() {
  return (
    <section
      id="resources-library"
      className="w-full bg-white py-[50px] scroll-mt-20"
    >
      <div className="mx-auto w-full max-w-[1326px] px-6 sm:px-8">
        {/* Top Dashed Preparation Status Card (#1828:8668) */}
        <div className="flex flex-col items-start gap-[28px] rounded-[28px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-7 sm:flex-row sm:items-center sm:p-[34px]">
          <div className="flex h-[92px] w-[92px] shrink-0 items-center justify-center rounded-[24px] bg-[#DDF4F2]">
            <Image
              src="/resources/res-empty-44.svg"
              alt=""
              width={44}
              height={44}
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[28px] sm:leading-[31.36px]">
              Resources are being prepared
            </h2>

            <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[15.5px] font-normal leading-[26.4px] text-[#51666A] sm:text-[16px]">
              No guides, reports or articles are published yet — so there’s
              nothing to filter. Explore our Solutions, Technology, and Support
              pages while resources are being prepared.
            </p>

            <div className="flex flex-wrap items-center gap-[10px] pt-[16px]">
              {DESTINATION_PILLS.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  className="inline-flex h-[40px] items-center gap-[8px] rounded-full bg-[#012226] px-[16px] font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-white transition hover:bg-[#1E6E73]"
                >
                  <Image
                    src={pill.icon}
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  <span>{pill.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Filters Sidebar + Planned Resource Categories Grid (#1828:8700) */}
        <div
          className="grid grid-cols-1 items-start gap-[24px] pt-[32px] lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "280px minmax(0, 1fr)",
            } as React.CSSProperties
          }
        >
          {/* Sidebar Filters (#1828:8701) */}
          <aside className="rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px]">
            <div className="flex items-center gap-[8px]">
              <Image
                src="/resources/res-filter-20.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold leading-[17.92px] tracking-[-0.025em] text-[#0B1F22]">
                Filters
              </h3>
            </div>

            <p className="pt-[12px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
              Type, topic, solution and audience filters appear only once
              published resources support them.
            </p>

            <ul className="flex flex-col gap-[8px] pt-[12px]">
              {FILTER_ROWS.map((row) => (
                <li
                  key={row}
                  className="flex h-[40.28px] items-center justify-between rounded-[10px] bg-[#F4FAF9] px-[12px] py-[9px] font-[family-name:var(--font-poppins)] text-[13.5px] text-[#51666A]"
                >
                  <span>{row}</span>
                  <span>—</span>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right Panel (#1828:8733) */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between gap-4 font-[family-name:var(--font-poppins)] text-[14px] text-[#51666A]">
              <p>
                Showing <strong className="font-bold">0</strong> of 0 resources
              </p>
              <p>Sort: Newest</p>
            </div>

            <div className="grid grid-cols-1 gap-[14px] pt-[14px] sm:grid-cols-2 xl:grid-cols-4">
              {PLANNED_TYPES.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
                >
                  <div
                    className="relative h-[120px] w-full shrink-0"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 247px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(1, 34, 38, 0.1) 0%, rgba(1, 34, 38, 0.75) 100%)",
                      }}
                    />
                    <div className="absolute left-[14px] top-[68px] flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-white shadow-sm">
                      <Image
                        src={card.icon}
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-[16px]">
                    <div>
                      <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold text-[#0B1F22]">
                        {card.title}
                      </h3>
                      <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                        {card.description}
                      </p>
                    </div>

                    <div className="pt-[12px]">
                      <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                        <span className="h-[6px] w-[6px] rounded-full bg-[#51666A]" />
                        <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                          None published
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Bottom Amber Disclaimer (#1828:8801) */}
            <div className="mt-[22px] flex items-start gap-[12px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
              <Image
                src="/resources/res-notice-amber-18.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
                Planned content types are shown for orientation only. Each
                appears as a filter only when at least one resource is
                published.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
