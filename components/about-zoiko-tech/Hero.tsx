import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden lg:min-h-[702px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 75% 40%, rgba(6, 58, 60, 1) 0%, rgba(6, 58, 60, 0) 60%), linear-gradient(180deg, rgba(0, 20, 21, 1) 0%, rgba(1, 26, 29, 1) 100%)",
      }}
    >
      {/* Background photo at 22% opacity */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.22]">
        <Image
          src="/about-zoiko-tech/hero-earth-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Subtle vertical grid mask overlay */}
      <img
        src="/about-zoiko-tech/hero-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 pt-[26px] sm:px-[32px]">
        <div className="flex flex-col items-center justify-center gap-10 pb-16 pt-8 lg:flex-row lg:gap-[48px] lg:pb-[150px] lg:pt-[56px]">
          {/* Left column */}
          <div className="flex w-full shrink-0 flex-col gap-[21.3px] lg:w-[568px] lg:pt-[20px]">
            <div className="flex flex-col gap-[20.97px] pt-[11px]">
              <div className="inline-flex self-start rounded-full border border-[#2FE0C8]/[0.35] bg-[#2FE0C8]/[0.14] px-[14px] pb-[7px] pt-[6px]">
                <span className="font-poppins text-[11.5px] font-semibold uppercase leading-none tracking-[0.16em] text-[#7FF0DD]">
                  About Zoiko Tech
                </span>
              </div>

              <h1 className="font-plus-jakarta text-[36px] font-extrabold uppercase leading-[1.1] tracking-[-0.03em] text-white sm:text-[46px] lg:w-[636px] lg:text-[58px]">
                Technology built
                <br />
                for the complexity
                <br className="hidden lg:block" /> of{" "}
                <span className="bg-[linear-gradient(90deg,#2FE0C8_0%,#7FF0DD_100%)] bg-clip-text text-transparent">
                  global business.
                </span>
              </h1>
            </div>

            <p className="font-poppins text-[16px] font-normal leading-[28.88px] text-[#C4D9D7] sm:text-[17.5px] lg:w-[605px]">
              <span className="lg:whitespace-nowrap">
                Zoiko Tech Inc. is a California-based global technology
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                company building artificial intelligence, digital
                infrastructure,
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                enterprise software, communications technology, financial
              </span>
              <br className="hidden lg:block" /> systems, and industry platforms.
            </p>

            <div className="flex flex-wrap items-stretch gap-[14px] pt-[10.7px]">
              <a
                href="#technology-estate"
                className="inline-flex items-center justify-center gap-[10px] rounded-[10px] border border-transparent bg-[#1E6E73] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Explore Our Technology</span>
                <Image
                  src="/about-zoiko-tech/icon-arrow-down.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </a>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center rounded-[10px] border border-white/80 px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact Sales
              </Link>
            </div>
          </div>

          {/* Right column: Orbit globe SVG illustration */}
          <div className="flex w-full max-w-[560px] shrink-0 items-center justify-center lg:h-[560px] lg:w-[560px]">
            <Image
              src="/about-zoiko-tech/hero-globe-diagram.svg"
              alt="Zoiko Tech six connected technology domains orbit diagram"
              width={560}
              height={560}
              priority
              className="h-auto w-full max-w-[560px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
