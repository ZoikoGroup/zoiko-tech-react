import Image from "next/image";
import Link from "next/link";

export function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden border-b-[0.8px] border-[#D5E8E6] pt-[26px]"
      style={{
        background:
          "linear-gradient(to bottom right, rgba(241, 251, 249, 1) 23%, rgba(15, 66, 72, 1) 69%)",
      }}
    >
      {/* Subtle Topographic Pattern Layer (#1746:13121, NORMAL blend on top of gradient) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/responsible-ai/rai-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Main Hero Container (#1746:13122) */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-10 pb-[64px] pt-[72px] lg:min-h-[703px] lg:flex-row lg:gap-6">
          {/* Left Column (#1746:13137) */}
          <div className="flex w-full flex-col items-start lg:max-w-[588px]">
            <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
              Trust &amp; Security
            </p>

            <h1 className="pt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[50px] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#012226] sm:text-[68px] lg:text-[76px] lg:leading-[76px]">
              Responsible <span className="text-[#1E6E73]">AI</span>
            </h1>

            <p className="mt-4 max-w-[540px] font-[family-name:var(--font-poppins)] text-[17px] leading-[1.65] text-[#2B3D40] sm:text-[19px] sm:leading-[31.35px]">
              Learn how Zoiko Tech approaches responsible AI design, oversight,
              and transparency.
            </p>

            {/* Primary & Secondary CTAs (#1746:13150) */}
            <div className="flex flex-wrap items-stretch gap-3 pt-[26px]">
              <Link
                href="#principles"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#17585C]"
              >
                <span>Explore our approach</span>
                <Image
                  src="/responsible-ai/rai-arrow-right-17.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="#concerns"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-[#0F4248] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#0F4248] transition hover:bg-[#0F4248]/10"
              >
                Raise an AI concern
              </Link>
            </div>

            {/* Scope Disclaimer Callout (#1746:13158) */}
            <div className="mt-[22px] flex max-w-[540px] items-start gap-[10px] rounded-[14px] border-[0.8px] border-[#D5E8E6] bg-white px-4 py-[14px]">
              <Image
                src="/responsible-ai/rai-info-18.svg"
                alt=""
                width={18}
                height={18}
                className="mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                Information on this page describes our approach.
                Product-specific practices and availability may vary.
              </p>
            </div>

            {/* Two Preview Image Tiles (#1746:13165) */}
            <div className="mt-[28px] grid w-full max-w-[540px] grid-cols-1 gap-[10px] sm:grid-cols-2">
              <div
                className="relative h-[120px] overflow-hidden rounded-[16px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/responsible-ai/rai-hero-models.webp"
                  alt="Models — abstract AI visualization"
                  fill
                  sizes="(max-width: 640px) 100vw, 265px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0) 40%, rgba(1, 34, 38, 0.8) 100%)",
                  }}
                />
                <span className="absolute bottom-[10px] left-3 z-10 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                  MODELS
                </span>
              </div>

              <div
                className="relative h-[120px] overflow-hidden rounded-[16px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/responsible-ai/rai-hero-people.webp"
                  alt="People — person reviewing work"
                  fill
                  sizes="(max-width: 640px) 100vw, 265px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0) 40%, rgba(1, 34, 38, 0.8) 100%)",
                  }}
                />
                <span className="absolute bottom-[10px] left-3 z-10 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                  PEOPLE
                </span>
              </div>
            </div>
          </div>

          {/* Right Diagram (#1746:13182) */}
          <div className="flex w-full items-center justify-center lg:max-w-[588px]">
            <Image
              src="/responsible-ai/rai-hero-diagram.svg"
              alt="Responsible AI governance cycle: Plan, Assess, Test, Deploy, Monitor & revise with Human oversight at the center"
              width={588}
              height={542}
              priority
              className="h-auto w-full max-w-[588px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
