import Image from "next/image";
import { PARTNER_PATHS, type PartnerPathId } from "./pathsData";

interface HeroSectionProps {
  activePath: PartnerPathId;
  onSelectPath: (id: PartnerPathId) => void;
}

export default function HeroSection({
  activePath,
  onSelectPath,
}: HeroSectionProps) {
  const handleCardClick = (id: PartnerPathId) => {
    onSelectPath(id);
    const el = document.getElementById("partner-paths");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      className="relative w-full overflow-hidden py-[50px] lg:min-h-[720px]"
      style={{
        background:
          "radial-gradient(circle 480px at 73% 46%, rgba(15, 66, 72, 0.34) 0%, rgba(47, 224, 200, 0) 96%), linear-gradient(171deg, rgba(243, 252, 250, 1) 0%, rgba(226, 245, 242, 1) 58%, rgba(207, 237, 233, 1) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[16px] px-6 sm:px-[32px] lg:gap-0">
        {/* Top Hero Grid: Left Copy + Right Isometric Diagram */}
        <div className="grid grid-cols-1 items-center gap-[40px] lg:min-h-[500px] lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:pt-[42px]">
          {/* Left column */}
          <div className="flex flex-col items-start gap-[16px] pt-[4px]">
            {/* Eyebrow */}
            <div className="flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="h-[10px] w-[10px] rotate-45 rounded-[2.5px] bg-[#2FE0C8]"
              />
              <span className="font-poppins text-[12px] font-semibold uppercase leading-[18px] tracking-[0.2em] text-[#17585C]">
                Partner with Zoiko Tech
              </span>
            </div>

            {/* H1 */}
            <h1 className="pt-[3.76px] font-plus-jakarta text-[42px] font-bold leading-[1.03] tracking-[-0.0227em] text-[#012226] sm:text-[54px] lg:text-[64px]">
              Collaborate with
              <br />
              <span className="text-[#1E6E73]">Zoiko Tech.</span>
            </h1>

            {/* Subtitle */}
            <p className="pt-[1.19px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A] sm:text-[18px]">
              Explore technology, channel and strategic partnership
              <br className="hidden sm:block" /> paths designed around verified
              capabilities and clear
              <br className="hidden sm:block" /> operating responsibilities.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-stretch gap-[14px] pt-[10px]">
              <a
                href="#partner-paths"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Choose your path</span>
                <Image
                  src="/partners/icon-arrow-right-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </a>

              <a
                href="#partner-interest"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
              >
                Express interest
              </a>
            </div>

            {/* Info disclaimer */}
            <div className="flex items-start gap-[8px]">
              <Image
                src="/partners/icon-info-muted.svg"
                alt=""
                width={16}
                height={20}
                className="mt-[1px] shrink-0"
              />
              <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                Expressing interest starts a conversation — it doesn’t make you
                a partner.
              </p>
            </div>
          </div>

          {/* Right column: Isometric diagram SVG (597x458) */}
          <div className="flex items-center justify-center">
            <img
              src="/partners/hero-diagram.svg"
              alt="Three partnership paths connecting Your organization and Zoiko Tech: Technology & integration, Channel & commercial, and Strategic & institutional"
              width={597}
              height={458}
              className="h-auto w-full max-w-[597px]"
            />
          </div>
        </div>

        {/* Bottom 3 Path Selector Cards */}
        <div className="grid grid-cols-1 gap-[14px] pt-[12px] md:grid-cols-3 lg:pt-0">
          {PARTNER_PATHS.map((path) => {
            const isActive = activePath === path.id;
            return (
              <button
                key={path.id}
                type="button"
                onClick={() => handleCardClick(path.id)}
                className={`flex items-center gap-[14px] rounded-[20px] border-2 bg-white p-[18px] text-left shadow-[0px_18px_40px_0px_rgba(1,34,38,0.10)] transition-colors ${
                  isActive
                    ? "border-[#0E7C71]"
                    : "border-transparent hover:border-[#0E7C71]/40"
                }`}
              >
                <div
                  className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[16px]"
                  style={{ backgroundColor: path.iconBg }}
                >
                  <Image
                    src={path.heroIcon}
                    alt=""
                    width={26}
                    height={26}
                    className="shrink-0"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="font-plus-jakarta text-[18px] font-bold leading-tight text-[#0B1F22]">
                    {path.title}
                  </div>
                  <div className="mt-[2px] font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                    {path.shortSubtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
