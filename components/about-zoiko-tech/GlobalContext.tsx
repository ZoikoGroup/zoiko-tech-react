import Image from "next/image";
import Link from "next/link";

const offices = [
  {
    eyebrow: "Global HQ",
    city: "Sacramento, California",
    line1: "1401 21st Street, Suite R",
    line2: "Sacramento, CA 95811, United States",
  },
  {
    eyebrow: "European HQ",
    city: "London, United Kingdom",
    line1: "167–169 Great Portland Street, 5th Floor",
    line2: "London W1W 5PF, United Kingdom",
  },
];

export default function GlobalContext() {
  return (
    <section
      id="global-context"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(230, 247, 245, 1) 0%, rgba(244, 252, 251, 1) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col gap-[22px] px-6 sm:px-[32px]">
        <div className="flex max-w-[820px] flex-col gap-[12px]">
          <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
            Global context
          </span>

          <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
            Built in California. Engineered for the
            <br className="hidden sm:block" /> world.
          </h2>

          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A]">
            <span className="lg:whitespace-nowrap">
              Headquartered in Sacramento, with a European headquarters in
              London. Wider operating
            </span>
            <br className="hidden lg:block" /> footprint details live in Global
            Presence.
          </p>
        </div>

        {/* Stylized map card */}
        <div
          className="relative h-[280px] w-full overflow-hidden rounded-[26px] shadow-[0px_30px_60px_0px_rgba(1,34,38,0.2)] sm:h-[440px] lg:h-[627px]"
          style={{
            background:
              "radial-gradient(circle at 50% 40%, rgba(10, 74, 76, 1) 0%, rgba(1, 34, 38, 1) 100%)",
          }}
        >
          <Image
            src="/about-zoiko-tech/global-map.webp"
            alt="Stylized globe map connecting Global HQ in Sacramento, California and European HQ in London, United Kingdom"
            fill
            sizes="(min-width: 1200px) 1136px, 100vw"
            className="object-cover"
          />
          <span className="absolute bottom-[15px] right-[24px] z-10 font-poppins text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/55">
            STYLIZED MAP
          </span>
        </div>

        {/* 3 cards row */}
        <div className="grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {offices.map((office) => (
            <div
              key={office.eyebrow}
              className="flex flex-col rounded-[18px] border border-[#D5E8E6] bg-white p-[22px]"
            >
              <div className="flex items-center gap-[8px] pb-[1px]">
                <Image
                  src="/about-zoiko-tech/icon-pin.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
                <span className="font-poppins text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1E6E73]">
                  {office.eyebrow}
                </span>
              </div>

              <h3 className="pt-[8px] font-plus-jakarta text-[19px] font-bold text-[#0B1F22]">
                {office.city}
              </h3>

              <address className="pt-[3px] font-poppins text-[14.5px] font-normal not-italic leading-[23.93px] text-[#51666A]">
                {office.line1}
                <br />
                {office.line2}
              </address>
            </div>
          ))}

          {/* Dark Global Presence card */}
          <div className="flex flex-col justify-between gap-[16px] rounded-[18px] border border-[#012226] bg-[#012226] p-[22px]">
            <div className="flex flex-col gap-[3px]">
              <span className="pb-[1px] font-poppins text-[14.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
                Global Presence
              </span>
              <h3 className="pt-[4px] font-plus-jakarta text-[19px] font-bold text-white">
                Where Zoiko Tech operates
              </h3>
              <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#A9C4C2]">
                Approved locations and operating context.
              </p>
            </div>

            <Link
              href="/global-vision"
              className="inline-flex w-full items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5CF0DC]"
            >
              <span>Explore Global Presence</span>
              <Image
                src="/about-zoiko-tech/icon-arrow-right-dark.svg"
                alt=""
                width={17}
                height={17}
                className="shrink-0"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
