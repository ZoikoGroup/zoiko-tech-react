import Image from "next/image";
import Link from "next/link";

const PHOTO_STRIP = [
  {
    tag: "WORKPLACE",
    caption: "Built for collaboration",
    image: "/company/co-strip-1.webp",
  },
  {
    tag: "PEOPLE",
    caption: "Teams that care",
    image: "/company/co-strip-2.webp",
  },
  {
    tag: "HEADQUARTERS",
    caption: "Sacramento & London",
    image: "/company/co-strip-3.webp",
  },
  {
    tag: "REACH",
    caption: "Across borders",
    image: "/company/co-strip-4.webp",
  },
] as const;

const PRESENCE_CARDS = [
  {
    pill: "Global presence",
    title: "Global HQ in Sacramento, European HQ in London",
    description: "See how our offices and service markets are organized.",
    cta: "Go to Global Presence",
    href: "/global-presence",
    image: "/company/co-presence-global.webp",
  },
  {
    pill: "Zoiko Group",
    title: "Part of the Zoiko Group",
    description:
      "Learn about the wider group. Entity relationship wording is pending Legal and Brand review.",
    cta: "Go to Zoiko Group",
    href: "/about-zoiko-tech",
    image: "/company/co-presence-group.webp",
  },
] as const;

export function PeoplePresenceAndNewsSection() {
  return (
    <>
      {/* 7. Photo Strip Section (#1828:8281) */}
      <section className="w-full overflow-hidden">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:var(--lg-cols)]"
          style={
            {
              "--lg-cols": "434.08fr 333.92fr 333.91fr 434.09fr",
            } as React.CSSProperties
          }
        >
          {PHOTO_STRIP.map((item) => (
            <figure
              key={item.tag}
              className="relative h-[240px] w-full overflow-hidden sm:h-[280px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
                }}
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-[20px] left-[20px] right-[20px]">
                <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                  {item.tag}
                </p>
                <p className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-white">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 8. People & Culture Section (#1828:7527) */}
      <section
        id="people-culture"
        className="w-full py-[50px] scroll-mt-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border-[0.8px] border-[#D5E8E6] bg-white lg:min-h-[778px] lg:grid-cols-2">
            {/* Left 3-Photo Bento Grid (#1828:7530) */}
            <div className="grid grid-cols-2 gap-[6px]">
              <div
                className="relative row-span-2 min-h-[340px] w-full overflow-hidden lg:min-h-[775px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/company/co-people-1.webp"
                  alt="People collaborating at Zoiko Tech"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="object-cover"
                />
              </div>

              <div
                className="relative min-h-[220px] w-full overflow-hidden lg:min-h-[480px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/company/co-people-2.webp"
                  alt="Team member working"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="object-cover"
                />
              </div>

              <div
                className="relative min-h-[160px] w-full overflow-hidden lg:min-h-[289px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/company/co-people-3.webp"
                  alt="Engineering collaboration"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Copy Column (#1828:7537) */}
            <div className="flex flex-col justify-center p-8 sm:p-11 lg:p-[44px]">
              <div className="max-w-[440.5px]">
                <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                  People &amp; culture
                </p>

                <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[34px] sm:leading-[38.08px]">
                  The people behind the platforms
                </h2>

                <p className="pt-[12px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#51666A]">
                  Leadership profiles are published on the Leadership &amp;
                  Governance page, and open roles on Careers. We don’t show
                  unapproved names, photos or headcount here.
                </p>

                <div className="flex flex-wrap items-center gap-[12px] pt-[22px]">
                  <Link
                    href="/leadership-and-governance"
                    className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#16595d]"
                  >
                    <span>Meet our leadership</span>
                    <Image
                      src="/company/co-arrow-right-17-white.svg"
                      alt=""
                      width={17}
                      height={17}
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/careers"
                    className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-[#1E6E73] bg-white px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#1E6E73] transition hover:bg-[#EEFAF8]"
                  >
                    Explore careers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Presence & Group Section (#1828:7614) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Presence &amp; group
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                <span className="block lg:whitespace-nowrap">
                  Where we are, and who
                </span>
                <span className="block lg:whitespace-nowrap">
                  we’re part of
                </span>
              </h2>
            </div>

            <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Office locations and service markets are different things — Global
              <br className="hidden lg:inline" /> Presence explains both.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] pt-[44px] lg:grid-cols-2">
            {PRESENCE_CARDS.map((card) => (
              <Link
                key={card.pill}
                href={card.href}
                className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[26px] bg-[#012226]"
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                />
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 636px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.92) 100%)",
                  }}
                />

                <div className="relative z-10 p-[30px]">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-full bg-[#17585C]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                      {card.pill}
                    </span>
                  </span>

                  <h3 className="max-w-[518px] pt-[8px] font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[26px] sm:leading-[29.12px]">
                    {card.title}
                  </h3>

                  <p className="max-w-[518px] pt-[8px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#C4D9D7]">
                    {card.description}
                  </p>

                  <div className="mt-[12px] inline-flex items-center gap-[6px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[26.4px] text-[#2FE0C8]">
                    <span>{card.cta}</span>
                    <Image
                      src="/company/co-arrow-right-20-mint.svg"
                      alt=""
                      width={20}
                      height={20}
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

      {/* 10. Latest from Zoiko Tech Section (#1828:7615) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Latest from Zoiko Tech
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                News and updates
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Only approved, published, dated articles appear here.
            </p>
          </div>

          <div className="pt-[44px]">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[22px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-[28px] md:flex-row md:items-center">
              <div className="flex items-start gap-[24px] sm:items-center">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-[16px] bg-[#DDF4F2]">
                  <Image
                    src="/company/co-news-icon.svg"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-[#0B1F22]">
                    No articles to show yet
                  </h3>
                  <p className="pt-0.5 font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                    Visit the Newsroom for official announcements as they’re
                    published.
                  </p>
                </div>
              </div>

              <Link
                href="/company-newsroom"
                className="inline-flex h-[50px] shrink-0 items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#16595d]"
              >
                <span>Go to Newsroom</span>
                <Image
                  src="/company/co-arrow-right-17-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
