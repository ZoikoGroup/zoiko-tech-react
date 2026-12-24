import Image from "next/image";

const EXPECT_STEPS = [
  {
    number: "1",
    title: "Type",
    description: "Guide, report, article, video or case study.",
  },
  {
    number: "2",
    title: "Published / updated date",
    description: "So you know how current it is.",
  },
  {
    number: "3",
    title: "Verified source",
    description: "Who owns and approved the content.",
  },
  {
    number: "4",
    title: "Clear next step",
    description: "Read, watch or go deeper — no hidden gates.",
  },
] as const;

const PHOTO_STRIP = [
  {
    tag: "LEARN",
    caption: "Practical guidance",
    image: "/resources/res-strip-1.webp",
  },
  {
    tag: "RESEARCH",
    caption: "Evidence, not hype",
    image: "/resources/res-strip-2.webp",
  },
  {
    tag: "WATCH",
    caption: "Sessions to follow",
    image: "/resources/res-strip-3.webp",
  },
  {
    tag: "READ",
    caption: "Insights and explainers",
    image: "/resources/res-strip-4.webp",
  },
] as const;

export function ExpectAndStripSection() {
  return (
    <>
      {/* 3. What To Expect & Specimen Card Section (#1828:8813) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(172, 255, 238, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1312px] px-6 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12">
            {/* Left Copy & Numbered List (#1828:8816) */}
            <div>
              <div className="max-w-[647px]">
                <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                  What to expect
                </p>
                <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                  Every resource, clearly labelled
                </h2>
                <p className="max-w-[568px] pt-[18px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
                  When resources are published, each card will tell you what it
                  is, when it was updated and where it came from.
                </p>
              </div>

              <ol className="flex max-w-[568px] flex-col gap-[12px] pt-[24px]">
                {EXPECT_STEPS.map((item) => (
                  <li
                    key={item.number}
                    className="grid grid-cols-[40px_minmax(0,1fr)] items-start gap-[14px]"
                  >
                    <span className="flex h-[40px] w-[40px] items-center justify-center rounded-full bg-[#012226] font-[family-name:var(--font-poppins)] text-[14px] font-bold text-[#2FE0C8]">
                      {item.number}
                    </span>
                    <div>
                      <p className="font-[family-name:var(--font-poppins)] text-[15.5px] font-bold leading-[25.58px] text-[#0B1F22]">
                        {item.title}
                      </p>
                      <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[26.4px] text-[#51666A]">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* Right Specimen Preview Card (#1828:8865) */}
            <div className="w-full overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_30px_60px_0_rgba(1,34,38,0.12)]">
              <div
                className="relative h-[200px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/resources/res-specimen.webp"
                  alt="Specimen resource card preview"
                  fill
                  sizes="440px"
                  className="object-cover"
                />
                <span className="absolute right-[14px] top-[14px] rounded-[6px] bg-[#F2C978] px-[10px] py-[5px] font-[family-name:var(--font-poppins)] text-[10px] font-bold uppercase tracking-[0.16em] text-[#001415]">
                  SPECIMEN
                </span>
              </div>

              <div className="p-[22px]">
                <div className="flex items-center gap-[8px] pt-[6px]">
                  <span className="rounded-[6px] bg-[#EEFAF8] px-[8px] py-[4px] font-[family-name:var(--font-poppins)] text-[12px] font-normal leading-[19.8px] text-[#51666A]">
                    Guide
                  </span>
                  <span className="rounded-[6px] bg-[#EEFAF8] px-[8px] py-[4px] font-[family-name:var(--font-poppins)] text-[12px] font-normal leading-[19.8px] text-[#51666A]">
                    Updated: —
                  </span>
                </div>

                <h3 className="pt-[8px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                  Resource title appears here
                </h3>

                <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                  A one- or two-sentence summary explaining why this resource is
                  useful.
                </p>

                <div className="flex items-center gap-[6px] pt-[12px]">
                  <Image
                    src="/resources/res-specimen-check.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[12.5px] font-normal leading-[20.63px] text-[#17585C]">
                    Source and owner shown when published
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Photo Strip Section (#1828:8891) */}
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
    </>
  );
}
