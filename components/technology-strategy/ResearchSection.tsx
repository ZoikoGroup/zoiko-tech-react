import Image from "next/image";
import Link from "next/link";

const RESEARCH_POINTS = [
  "Research isn’t available for production use.",
  "Exploration doesn’t imply a product, date or commitment.",
  "If research becomes a capability, it gets a maturity label first.",
];

export default function ResearchSection() {
  return (
    <section
      id="research"
      className="w-full bg-white py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div
          className="grid grid-cols-1 items-center gap-8 rounded-[28px] border-2 border-dashed border-[#D3B87A] p-[28px] sm:p-[44px] lg:min-h-[447.89px] lg:grid-cols-[minmax(0,1.20fr)_minmax(0,1fr)] lg:gap-[40px]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(159deg, #FFFBF2 0px, #FFFBF2 14px, #FFF7E6 14px, #FFF7E6 28px)",
          }}
        >
          {/* Left column */}
          <div className="flex flex-col gap-[11.2px]">
            <div className="inline-flex self-start items-center gap-[8px] rounded-full bg-[#F6E6C1] px-[12px] pt-[6px] pb-[7px]">
              <img
                src="/technology-strategy/icon-research-badge.svg"
                alt=""
                width={15}
                height={15}
                className="shrink-0"
              />
              <span className="font-poppins text-[11.5px] font-semibold uppercase leading-none tracking-[0.14em] text-[#7A5408]">
                Research / exploratory
              </span>
            </div>

            <h2 className="pt-[3.2px] font-plus-jakarta text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[36px]">
              Research &amp; frontier work
            </h2>

            <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#5E5A4E] lg:whitespace-nowrap">
              Zoiko Tech explores new ideas before they become products. This
              work
              <br className="hidden lg:block" /> is kept clearly separate from
              production capability.
            </p>

            <ul className="flex flex-col gap-[10px] pt-[4.8px]">
              {RESEARCH_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-[10px]">
                  <img
                    src="/technology-strategy/icon-research-check.svg"
                    alt=""
                    width={18}
                    height={20}
                    className="mt-[2px] shrink-0"
                  />
                  <span className="font-poppins text-[15px] font-normal leading-[1.65] text-[#5E5A4E]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-[10.8px]">
              <Link
                href="/research"
                className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#7A5408] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#614306]"
              >
                <span>Explore Research</span>
                <img
                  src="/technology-strategy/icon-arrow-right-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
              </Link>
            </div>
          </div>

          {/* Right exploratory photo card */}
          <div
            className="relative h-[280px] w-full overflow-hidden rounded-[22px] sm:h-[340px] lg:h-[355.89px]"
            style={{
              background:
                "linear-gradient(157deg, rgba(43, 58, 59, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/technology-strategy/research-lab.webp"
              alt="Exploratory laboratory research workspace"
              fill
              sizes="(min-width: 1024px) 474px, 100vw"
              className="object-cover"
            />
            <div className="absolute left-[14px] top-[14px] z-10 rounded-[8px] bg-[#FFF7E6]/95 px-[10px] pt-[6px] pb-[7px]">
              <span className="font-poppins text-[11px] font-semibold uppercase leading-none tracking-[0.12em] text-[#7A5408]">
                EXPLORATORY
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
