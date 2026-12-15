import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#00100F]">
      {/* Subtle architectural grid lines */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(47, 224, 200, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(47, 224, 200, 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Full-bleed radial mint glow (inset-0 so it never clips) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 72% 45%, rgba(47, 224, 200, 0.18) 0%, rgba(47, 224, 200, 0) 70%)",
        }}
      />

      {/* Topographic background contour pattern */}
      <Image
        src="/technology-strategy/hero-pattern-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none object-cover object-center opacity-85"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-12 pt-[56px] pb-[56px] lg:min-h-[640px] lg:grid-cols-[minmax(0,564px)_minmax(0,560px)] lg:justify-between lg:gap-[52px] lg:pt-[74px] lg:pb-[64px]">
          {/* Left column */}
          <div className="flex flex-col gap-[21.3px]">
            <div className="flex flex-col gap-[20px] pt-[11px]">
              <div className="inline-flex self-start rounded-full border border-[#2FE0C8]/[0.35] bg-[#2FE0C8]/[0.14] px-[14px] pt-[6px] pb-[7px]">
                <span className="font-poppins text-[11.5px] font-semibold uppercase leading-none tracking-[0.16em] text-[#7FF0DD]">
                  Technology Strategy
                </span>
              </div>

              <h1 className="font-plus-jakarta text-[38px] font-extrabold leading-[1.05] tracking-[-0.0143em] sm:text-[48px] lg:text-[56px]">
                <span className="block text-white lg:whitespace-nowrap">
                  Build once.
                </span>
                <span className="block text-[#2FE0C8] lg:whitespace-nowrap">
                  Integrate intelligently.
                </span>
                <span className="block text-[#7FF0DD]/85 lg:whitespace-nowrap">
                  Govern continuously.
                </span>
              </h1>
            </div>

            <p className="max-w-[564px] font-poppins text-[16px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[17.5px] sm:leading-[28.88px]">
              <span className="lg:whitespace-nowrap">
                How Zoiko Tech connects artificial intelligence, digital
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                infrastructure, developer capabilities, identity, security and
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                product platforms through shared foundations and governed
              </span>
              <br className="hidden lg:block" /> operating principles.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-stretch gap-[14px] pt-[8.7px]">
              <a
                href="#estate-map"
                className="inline-flex items-center justify-center gap-[10px] rounded-[10px] border border-transparent bg-[#2FE0C8] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5ce8d4]"
              >
                <span>Explore Our Technology</span>
                <Image
                  src="/technology-strategy/icon-arrow-right-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </a>

              <Link
                href="/developer-portal"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/80 px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Developer Platform
              </Link>
            </div>

            {/* Metadata footer */}
            <div className="flex flex-wrap items-center gap-[18px] pt-[4.7px]">
              <div className="inline-flex items-center gap-[8px]">
                <Image
                  src="/technology-strategy/icon-hero-version.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span className="font-poppins text-[12.5px] font-medium text-[#8FB0AD]">
                  Content version V2.0 · draft for approval
                </span>
              </div>

              <div className="inline-flex items-center gap-[8px]">
                <Image
                  src="/technology-strategy/icon-hero-maturity.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span className="font-poppins text-[12.5px] font-medium text-[#8FB0AD]">
                  Capabilities labelled by maturity
                </span>
              </div>
            </div>
          </div>

          {/* Right visual triad */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <img
              src="/technology-strategy/hero-triad.svg"
              alt="Build reusable foundations, Integrate across platforms, Govern continuously around Shared Foundations"
              width={560}
              height={470}
              className="h-auto w-full"
            />

            {/* Top-left floating chip */}
            <div className="absolute left-[4%] top-[2.5%] flex items-center gap-[10px] rounded-[12px] border border-[#7FF0DD]/30 bg-[#031B1C]/85 px-[14px] py-[9.5px] backdrop-blur-[8px] sm:left-[80px] sm:top-[11.95px]">
              <img
                src="/technology-strategy/icon-chip-layers.svg"
                alt=""
                width={18}
                height={20}
                className="shrink-0"
              />
              <span className="font-poppins text-[13px] font-normal leading-[1.65] text-white whitespace-nowrap">
                6 layers · 1 estate
              </span>
            </div>

            {/* Bottom-right floating chip */}
            <div className="absolute bottom-[0%] right-[2%] flex items-center gap-[10px] rounded-[12px] border border-[#7FF0DD]/30 bg-[#031B1C]/85 px-[14px] py-[9.5px] backdrop-blur-[8px] sm:bottom-auto sm:left-[389.63px] sm:right-auto sm:top-[432.56px]">
              <img
                src="/technology-strategy/icon-chip-labelled.svg"
                alt=""
                width={18}
                height={20}
                className="shrink-0"
              />
              <span className="font-poppins text-[13px] font-normal leading-[1.65] text-white whitespace-nowrap">
                Maturity-labelled
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
