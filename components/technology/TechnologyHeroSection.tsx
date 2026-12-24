import Image from "next/image";
import Link from "next/link";

const TICKER_ITEMS = [
  { label: "Cloud & Infrastructure", icon: "/technology/tech-marquee-1.svg" },
  { label: "AI Safety & Governance", icon: "/technology/tech-marquee-2.svg" },
  { label: "Integration", icon: "/technology/tech-marquee-3.svg" },
  { label: "Security", icon: "/technology/tech-marquee-4.svg" },
  { label: "APIs & SDKs", icon: "/technology/tech-marquee-5.svg" },
  { label: "Architecture", icon: "/technology/tech-marquee-6.svg" },
  { label: "Responsible AI", icon: "/technology/tech-marquee-7.svg" },
] as const;

export function TechnologyHeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#00181A]">
      {/* Base Dark Canvas + Directional Gradient Scrim + Server Rack Texture + Right Glow (#1825:5205..5209) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(0, 24, 26, 0.97) 0%, rgba(0, 24, 26, 0.88) 42%, rgba(0, 24, 26, 0.55) 100%)",
          }}
        />
        <Image
          src="/technology/tech-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.28]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(100deg, rgba(0, 20, 22, 0.92) 0%, rgba(0, 24, 26, 0.55) 45%, rgba(0, 24, 26, 0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 72% 45%, rgba(47, 224, 200, 0.22) 0%, rgba(47, 224, 200, 0) 55%), radial-gradient(circle at 86% 85%, rgba(242, 201, 120, 0.12) 0%, rgba(242, 201, 120, 0) 50%)",
          }}
        />
      </div>

      {/* Main Content Grid (#1825:5210) */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div
          className="grid grid-cols-1 items-center gap-[28px] py-12 lg:min-h-[733.6px] lg:[grid-template-columns:var(--lg-cols)] lg:pb-[56px] lg:pt-[76px]"
          style={
            {
              "--lg-cols": "546.66fr 601.34fr",
            } as React.CSSProperties
          }
        >
          {/* Left Copy Column (#1825:5221) */}
          <div className="flex flex-col items-start">
            <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
              Technology
            </span>

            <h1 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[38px] font-bold leading-[1.06] tracking-[-0.045em] text-white sm:text-[52px] lg:text-[56px] xl:text-[62px] lg:leading-[69.36px]">
              <span className="block whitespace-nowrap">Technology that</span>
              <span className="block whitespace-nowrap">
                powers{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, rgba(47, 224, 200, 1) 0%, rgba(127, 240, 221, 1) 50%, rgba(242, 201, 120, 1) 100%)",
                  }}
                >
                  possibility
                </span>
              </span>
            </h1>

            <p className="mt-[18px] max-w-[500px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[19px] sm:leading-[31.35px]">
              Explore how technology capabilities can support
              <br className="hidden sm:inline" /> secure, scalable, and
              responsible digital experiences.
            </p>

            {/* Primary & Secondary CTAs (#1825:5233) */}
            <div className="flex flex-wrap items-center gap-[12px] pt-[26px]">
              <Link
                href="#technology-categories"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
              >
                <span>Explore technologies</span>
                <Image
                  src="/technology/tech-arrow-right-17-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-white/10"
              >
                Discuss your technology needs
              </Link>
            </div>

            {/* 2 Quick Category Tiles (#1825:5241) */}
            <div className="grid w-full max-w-[540px] grid-cols-1 gap-[12px] pt-[26px] sm:grid-cols-2">
              <Link
                href="#technology-categories"
                className="group relative flex h-[96px] items-center overflow-hidden rounded-[16px] border-[0.8px] border-[#7FF0DD]/30 p-[14px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/technology/tech-tile-cloud.webp"
                  alt=""
                  fill
                  sizes="264px"
                  className="object-cover opacity-[0.55] transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(0, 20, 21, 0.9) 0%, rgba(0, 20, 21, 0.3) 100%)",
                  }}
                />
                <div className="relative z-10 flex items-center gap-[10px]">
                  <Image
                    src="/technology/tech-tile-cloud-icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-bold leading-[23.92px] text-white">
                      Cloud &amp; Infrastructure
                    </p>
                    <p className="font-[family-name:var(--font-poppins)] text-[11.5px] leading-[18.98px] text-[#A9C4C2]">
                      Detail page coming soon
                    </p>
                  </div>
                </div>
              </Link>

              <Link
                href="#technology-categories"
                className="group relative flex h-[96px] items-center overflow-hidden rounded-[16px] border-[0.8px] border-[#7FF0DD]/30 p-[14px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/technology/tech-tile-ai.webp"
                  alt=""
                  fill
                  sizes="264px"
                  className="object-cover opacity-[0.55] transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(90deg, rgba(0, 20, 21, 0.9) 0%, rgba(0, 20, 21, 0.3) 100%)",
                  }}
                />
                <div className="relative z-10 flex items-center gap-[10px]">
                  <Image
                    src="/technology/tech-tile-ai-icon.svg"
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-bold leading-[23.92px] text-white">
                      AI Safety &amp; Governance
                    </p>
                    <p className="font-[family-name:var(--font-poppins)] text-[11.5px] leading-[18.98px] text-[#A9C4C2]">
                      Detail page coming soon
                    </p>
                  </div>
                </div>
              </Link>
            </div>

            {/* Availability Notice (#1825:5265) */}
            <div className="flex items-center gap-[10px] pt-[16px]">
              <Image
                src="/technology/tech-hero-info.svg"
                alt=""
                width={17}
                height={17}
                className="shrink-0"
                aria-hidden="true"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#A9C4C2]">
                Availability and technical scope vary by product and engagement.
              </p>
            </div>
          </div>

          {/* Right Isometric Conceptual Stack Visual (#1825:5278) */}
          <div className="relative mx-auto w-full max-w-[601.34px] aspect-square">
            {/* Base Isometric Stack SVG */}
            <img
              src="/technology/tech-hero-stack.svg"
              alt="Illustrative conceptual technology stack across Experiences, Platforms, AI & Data, and Cloud & Infrastructure"
              width={656}
              height={602}
              className="pointer-events-none h-full w-auto max-w-none select-none"
            />

            {/* Floating Photo 1: Engineering (#1825:5363) */}
            <figure
              className="absolute hidden overflow-hidden rounded-[18px] border-[2.4px] border-white/90 shadow-[0_26px_50px_0_rgba(0,0,0,0.5)] -rotate-[4deg] sm:block"
              style={{
                left: "5.38%",
                top: "1%",
                width: "24%",
                height: "30%",
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/technology/tech-float-engineering.webp"
                alt="Engineering"
                fill
                sizes="150px"
                className="object-cover"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 px-[10px] pb-[8px] pt-[22px] font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              >
                Engineering
              </figcaption>
            </figure>

            {/* Floating Photo 2: AI & data (#1825:5368) */}
            <figure
              className="absolute hidden overflow-hidden rounded-[18px] border-[2.4px] border-white/90 shadow-[0_26px_50px_0_rgba(0,0,0,0.5)] rotate-[4deg] sm:block"
              style={{
                left: "81.21%",
                top: "0.5%",
                width: "21%",
                height: "21%",
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/technology/tech-float-ai.webp"
                alt="AI & data"
                fill
                sizes="130px"
                className="object-cover"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 px-[10px] pb-[8px] pt-[22px] font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              >
                AI &amp; data
              </figcaption>
            </figure>

            {/* Floating Photo 3: Connected (#1825:5372) */}
            <figure
              className="absolute hidden overflow-hidden rounded-[18px] border-[2.4px] border-white/90 shadow-[0_26px_50px_0_rgba(0,0,0,0.5)] -rotate-[2deg] sm:block"
              style={{
                left: "1.56%",
                top: "74%",
                width: "24%",
                height: "18.5%",
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/technology/tech-float-connected.webp"
                alt="Connected"
                fill
                sizes="150px"
                className="object-cover"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 px-[10px] pb-[8px] pt-[22px] font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              >
                Connected
              </figcaption>
            </figure>

            {/* Floating Pill 1: 4 layers (#1825:5376) */}
            <div
              className="absolute hidden items-center gap-[10px] rounded-[14px] border-[0.8px] border-[#7FF0DD]/30 bg-[#012226]/70 px-[14px] py-[12px] shadow-[0_16px_30px_0_rgba(0,0,0,0.3)] backdrop-blur-[10px] sm:flex"
              style={{ left: "34%", top: "2%" }}
            >
              <Image
                src="/technology/tech-pill-layers.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-white">
                  4 layers
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[19px] text-[#C4D9D7]">
                  One conceptual
                  <br />
                  stack
                </p>
              </div>
            </div>

            {/* Floating Pill 2: Governed (#1825:5388) */}
            <div
              className="absolute hidden items-center gap-[10px] rounded-[14px] border-[0.8px] border-[#7FF0DD]/30 bg-[#012226]/70 px-[14px] py-[12px] shadow-[0_16px_30px_0_rgba(0,0,0,0.3)] backdrop-blur-[10px] sm:flex"
              style={{ left: "36%", top: "77.5%" }}
            >
              <Image
                src="/technology/tech-pill-governed.svg"
                alt=""
                width={22}
                height={22}
                aria-hidden="true"
              />
              <div>
                <p className="font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-white">
                  Governed
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[19px] text-[#C4D9D7]">
                  Security across every
                  <br />
                  layer
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker Strip (#1825:6026) */}
      <div className="relative z-10 w-full overflow-hidden border-t-[0.8px] border-[#7FF0DD]/15 bg-[#001415]/65">
        <div className="flex w-max items-center gap-[36px] px-6 py-[16px]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-[10px]"
            >
              <Image
                src={item.icon}
                alt=""
                width={18}
                height={18}
                className="shrink-0"
                aria-hidden="true"
              />
              <span className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#C4D9D7] whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
