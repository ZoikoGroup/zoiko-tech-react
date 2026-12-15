import Image from "next/image";

const GLANCE_ITEMS = [
  {
    icon: "/technology-strategy/icon-glance-build.svg",
    title: "What we build",
    description: (
      <>
        Six connected
        <br />
        layers
      </>
    ),
  },
  {
    icon: "/technology-strategy/icon-layer-1.svg",
    title: (
      <>
        Shared
        <br />
        foundations
      </>
    ),
    description: "Built once, reused",
  },
  {
    icon: "/technology-strategy/icon-glance-govern.svg",
    title: "How we govern",
    description: "Explicit controls",
  },
  {
    icon: "/technology-strategy/icon-glance-maturity.svg",
    title: "Maturity",
    description: "Five clear labels",
  },
];

export default function StrategyAtAGlanceSection() {
  return (
    <section className="w-full bg-white py-[30px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#D5E8E6] bg-white shadow-[0px_30px_60px_0px_rgba(1,34,38,0.15)] lg:min-h-[345.73px] lg:grid-cols-[minmax(0,1.30fr)_minmax(0,2fr)]">
          {/* Left teal panel */}
          <div className="flex flex-col gap-[9.36px] bg-[#1E6E73] p-[28px] sm:p-[34px]">
            <p className="font-poppins text-[11.5px] font-semibold uppercase leading-[19px] tracking-[0.18em] text-[#BFF5EC]">
              Strategy at a glance
            </p>
            <h2 className="font-plus-jakarta text-[26px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[28px]">
              How does Zoiko Tech
              <br className="hidden sm:block" /> approach technology
              <br className="hidden sm:block" /> strategy?
            </h2>
          </div>

          {/* Right white content + 4 mini cards */}
          <div className="flex flex-col justify-between gap-[22px] p-[28px] sm:p-[34px]">
            <p className="font-poppins text-[16px] font-normal leading-[1.7] text-[#0B1F22] sm:text-[17px]">
              <span className="lg:whitespace-nowrap">
                Zoiko Tech’s strategy is to build reusable technology
                foundations, integrate
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                them across platforms and solutions, govern them with explicit
                security,
              </span>
              <br className="hidden lg:block" />{" "}
              <span className="lg:whitespace-nowrap">
                privacy, responsible-AI and lifecycle controls, and distinguish
                proven
              </span>
              <br className="hidden lg:block" /> capability from research and
              roadmap work.
            </p>

            <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2 xl:grid-cols-4">
              {GLANCE_ITEMS.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col rounded-[14px] bg-[#EEFAF8] p-[14px]"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                  <h3 className="pt-[13.89px] pb-[2.5px] font-poppins text-[14px] font-semibold leading-[1.35] text-[#0B1F22]">
                    {item.title}
                  </h3>
                  <p className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
