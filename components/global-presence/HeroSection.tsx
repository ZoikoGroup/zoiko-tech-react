import Image from "next/image";

const SECTION_INDEX = [
  {
    letter: "A",
    label: "Headquarters",
    href: "#headquarters",
    widthClass: "lg:w-[296px]",
  },
  {
    letter: "B",
    label: "What a location means",
    href: "#what-a-location-means",
    widthClass: "lg:w-[320px]",
  },
  {
    letter: "C",
    label: "Location registry",
    href: "#location-registry",
    widthClass: "lg:w-[296px]",
  },
  {
    letter: "D",
    label: "Contact by intent",
    href: "#contact-by-intent",
    widthClass: "lg:w-[288px]",
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden text-white lg:min-h-[760px]"
      style={{
        background:
          "radial-gradient(circle 540px at 72% 45%, rgba(47, 224, 200, 0.18) 0%, rgba(47, 224, 200, 0) 70%), #000E0F",
      }}
    >
      {/* Top hero canvas */}
      <div className="relative mx-auto max-w-[1440px] lg:min-h-[624px]">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
          <div className="relative z-10 flex flex-col pt-[52px] pb-[40px] lg:max-w-[760px] lg:pt-[108px] lg:pb-[40px]">
            <div className="flex flex-col gap-[20px]">
              {/* Eyebrow */}
              <div className="flex items-center gap-[14px] pb-[1px]">
                <span className="h-[1.5px] w-[48px] bg-[#2FE0C8]" />
                <span className="font-poppins text-[12px] font-semibold uppercase leading-none tracking-[0.3em] text-[#2FE0C8]">
                  Global Presence
                </span>
              </div>

              {/* Display Heading */}
              <h1 className="font-plus-jakarta text-[42px] font-bold leading-[0.98] tracking-[-0.04em] text-white sm:text-[64px] lg:text-[84px]">
                Built in California.
                <br />
                <span className="font-semibold text-[#2FE0C8] [text-shadow:0_0_1px_#7FF0DD]">
                  Engineered for the
                  <br />
                  world.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="max-w-[560px] pt-[3px] font-poppins text-[16px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[18px]">
                See Zoiko Tech’s verified headquarters and approved operating
                locations, with clear routes for enterprise, careers,
                partnerships and general enquiries.
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap items-stretch gap-[14px] pt-[8px]">
                <a
                  href="#headquarters"
                  className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5ce8d4]"
                >
                  <span>See our headquarters</span>
                  <Image
                    src="/global-presence/icon-arrow-right-dark.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                  />
                </a>

                <a
                  href="#contact-by-intent"
                  className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-white/80 bg-transparent px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:border-[#2FE0C8] hover:bg-white/[0.06]"
                >
                  Find the right contact
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right isometric globe illustration matching Figma x:742 y:118 w:665 h:466 */}
        <div className="pointer-events-none mx-auto flex max-w-[665px] justify-center px-6 pb-8 lg:absolute lg:right-[33px] lg:top-[118px] lg:w-[665px] lg:px-0 lg:pb-0">
          <Image
            src="/global-presence/hero-globe-raw.webp"
            alt="Isometric network visualization connecting Global HQ in Sacramento, CA and European HQ in London, UK"
            width={1400}
            height={980}
            priority
            sizes="(min-width: 1024px) 665px, 100vw"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Bottom section index strip (h-88px in Figma) */}
      <div className="relative z-10 border-t border-[#7FF0DD]/20">
        <div className="mx-auto flex max-w-[1440px] flex-wrap justify-center lg:min-h-[88px] lg:flex-nowrap">
          {SECTION_INDEX.map((item, idx) => (
            <a
              key={item.letter}
              href={item.href}
              className={`group flex w-1/2 items-baseline gap-[16px] px-[20px] py-[22px] transition-colors hover:bg-white/[0.03] sm:px-[24px] lg:w-auto ${
                item.widthClass
              } ${
                idx < SECTION_INDEX.length - 1
                  ? "border-r border-[#7FF0DD]/[0.12]"
                  : ""
              } ${idx < 2 ? "border-b border-[#7FF0DD]/[0.12] lg:border-b-0" : ""}`}
            >
              <span className="font-plus-jakarta text-[28px] font-extrabold leading-none text-[#2FE0C8] sm:text-[34px]">
                {item.letter}
              </span>
              <span className="font-poppins text-[13.5px] font-medium leading-[23.93px] text-[#C4D9D7] transition-colors group-hover:text-white sm:text-[14.5px]">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
