import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-[#D5E8E6] pt-9 pb-14 lg:pb-16">
      <Image
        src="/case-studies/hero-bg.webp"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="pointer-events-none object-cover object-center invert opacity-[0.07]"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,598fr)_minmax(0,730fr)] items-center gap-10 lg:gap-12">
          {/* Left Copy Column */}
          <div>
            <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
              Resources &middot; evidence
            </p>
            <h1 className="mt-3.5 font-plus-jakarta text-[50px] sm:text-[72px] lg:text-[92px] font-extrabold leading-[1.0] tracking-[-0.055em] text-[#012226]">
              Case Studies
            </h1>
            <p className="mt-4.5 font-poppins text-[18px] sm:text-[19.5px] leading-[1.65] text-[#2B3D40] max-w-[520px]">
              Real stories of challenges, approaches and evidenced outcomes
              &mdash; published only with customer permission and verified
              results.
            </p>

            {/* CTA Row */}
            <div className="mt-[26px] flex flex-wrap items-center gap-3">
              <Link
                href="#directory"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] bg-[#1E6E73] hover:bg-[#17585C] px-6 font-poppins text-[15px] font-semibold text-white transition-colors"
              >
                <span>Explore stories</span>
                <Image
                  src="/case-studies/icon-hero-arrow.svg"
                  alt=""
                  width={17}
                  height={17}
                />
              </Link>

              <Link
                href="#how-approved"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white hover:bg-[#EEFAF8] px-6 font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors"
              >
                How stories are approved
              </Link>
            </div>

            {/* Our Promise Callout */}
            <div className="mt-6 flex items-start gap-3 rounded-r-[14px] border-l-4 border-[#2FE0C8] bg-[#EEFAF8] px-[18px] py-4 max-w-[518px]">
              <Image
                src="/case-studies/icon-promise-info.svg"
                alt=""
                width={20}
                height={20}
                className="mt-0.5 shrink-0"
              />
              <p className="font-poppins text-[14px] leading-[1.65] text-[#0B1F22]">
                Our promise: no invented customers, quotes or metrics. Every
                outcome shows its method, time period and caveats.
              </p>
            </div>
          </div>

          {/* Right Bento Grid + Floating Quote Card */}
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,405fr)_minmax(0,311fr)] gap-[14px]">
              {/* Left Tall Tile */}
              <figure className="relative h-[380px] sm:h-[520px] sm:row-span-2 overflow-hidden rounded-[24px] bg-[#012226]">
                <Image
                  src="/case-studies/hero-specimen-main.webp"
                  alt="Where real customer stories will appear"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 405px"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0) 45%, rgba(1, 34, 38, 0.85) 100%)",
                  }}
                />
                <figcaption className="absolute inset-x-[18px] bottom-[18px] z-10">
                  <span className="inline-block rounded-[6px] bg-[#F2C978] px-2 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#012226]">
                    SPECIMEN
                  </span>
                  <p className="mt-2 font-plus-jakarta text-[18px] font-bold leading-[1.25] text-white">
                    Where real customer stories will appear
                  </p>
                </figcaption>
              </figure>

              {/* Top Right Tile */}
              <figure className="relative h-[240px] sm:h-[253px] overflow-hidden rounded-[24px] bg-[#012226]">
                <Image
                  src="/case-studies/hero-specimen-top.webp"
                  alt="Challenge, approach and outcome"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 311px"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0) 45%, rgba(1, 34, 38, 0.85) 100%)",
                  }}
                />
                <figcaption className="absolute inset-x-[18px] bottom-[18px] z-10">
                  <span className="inline-block rounded-[6px] bg-[#F2C978] px-2 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#012226]">
                    SPECIMEN
                  </span>
                  <p className="mt-2 font-plus-jakarta text-[18px] font-bold leading-[1.25] text-white">
                    Challenge &middot; approach &middot; outcome
                  </p>
                </figcaption>
              </figure>

              {/* Bottom Right Tile */}
              <figure className="relative h-[240px] sm:h-[253px] overflow-hidden rounded-[24px] bg-[#012226]">
                <Image
                  src="/case-studies/hero-specimen-bottom.webp"
                  alt="With permission and dates"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 100vw, 311px"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0) 45%, rgba(1, 34, 38, 0.85) 100%)",
                  }}
                />
                <figcaption className="absolute inset-x-[18px] bottom-[18px] z-10">
                  <span className="inline-block rounded-[6px] bg-[#F2C978] px-2 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#012226]">
                    SPECIMEN
                  </span>
                  <p className="mt-2 font-plus-jakarta text-[18px] font-bold leading-[1.25] text-white">
                    With permission and dates
                  </p>
                </figcaption>
              </figure>
            </div>

            {/* Floating Quote Overlay Card */}
            <div className="hidden lg:block absolute -left-[30px] top-[24px] w-[250px] rounded-[20px] bg-white px-5 py-[18px] shadow-[0_24px_50px_0_rgba(1,34,38,0.2)] z-20">
              <Image
                src="/case-studies/icon-quote-card.svg"
                alt=""
                width={210}
                height={35}
              />
              <p className="mt-1 font-poppins text-[14px] font-bold leading-[1.65] text-[#012226]">
                Approved quotes only
              </p>
              <p className="font-poppins text-[14px] leading-[1.65] text-[#51666A]">
                Attributed and dated &mdash; never invented.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
