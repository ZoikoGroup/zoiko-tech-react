import Image from "next/image";
import Link from "next/link";

export function ZoikoGroupDirectorySection() {
  return (
    <section id="businesses" className="w-full bg-white py-20 lg:py-[96px]">
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Businesses &amp; brands
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1F22] sm:text-[42px]">
              Group directory
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A] lg:pb-1">
            Only verified names, relationship labels and approved destinations
            are listed.
          </p>
        </div>

        {/* 3-Column Directory Grid */}
        <div className="mt-10 grid grid-cols-1 gap-[18px] md:grid-cols-3 lg:mt-[44px]">
          {/* Card 1: Verified Zoiko Tech */}
          <article className="flex min-h-[455px] flex-col overflow-hidden rounded-[24px] border-[1.6px] border-[#1E6E73] bg-white">
            <div className="relative h-[170px] w-full shrink-0 overflow-hidden">
              <Image
                src="/zoiko-group/directory-zoiko-tech.webp"
                alt="Zoiko Tech office"
                fill
                sizes="(max-width: 768px) 100vw, 447px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#E6F6F3] px-3 py-1 font-[family-name:var(--font-poppins)] text-[12px] font-semibold leading-none text-[#17585C]">
                  Verified
                </span>
                <h3 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0B1F22]">
                  Zoiko Tech
                </h3>
                <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                  Enterprise SaaS, AI-powered platforms and intelligent
                  infrastructure for businesses and governments.
                </p>
              </div>

              <div className="mt-4 space-y-[6px]">
                <div className="flex flex-col">
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Relationship
                  </span>
                  <span className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                    Zoiko Group company
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Headquarters
                  </span>
                  <span className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                    Sacramento, California · London, UK
                  </span>
                </div>
              </div>

              <div className="mt-auto pt-5">
                <Link
                  href="/company"
                  className="inline-flex items-center gap-2 font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold text-[#1E6E73] transition-opacity hover:opacity-80"
                >
                  <span>Explore Zoiko Tech</span>
                  <Image
                    src="/zoiko-group/icon-arrow-right-teal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="h-4 w-4"
                  />
                </Link>
              </div>
            </div>
          </article>

          {/* Cards 2 & 3: Dashed Placeholders */}
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="flex min-h-[455px] flex-col items-center justify-center rounded-[24px] border-[1.6px] border-dashed border-[#EADFCB] bg-[#FBF8F1] p-8 text-center"
            >
              <Image
                src="/zoiko-group/icon-plus-placeholder.svg"
                alt=""
                width={40}
                height={40}
                className="h-10 w-10"
              />
              <h3 className="mt-4 font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-[#0B1F22]">
                Group business
              </h3>
              <p className="mt-2 max-w-[260px] font-[family-name:var(--font-poppins)] text-[14px] leading-[22px] text-[#51666A]">
                Listed once its name, relationship and destination are verified.
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Amber Banner */}
        <div className="mt-[22px] flex items-center gap-[12px] rounded-[14px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <Image
            src="/zoiko-group/icon-info-amber.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
            Looking for the external group site? Visit{" "}
            <Link
              href="https://zoikogroup.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
            >
              Zoiko Group
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
