import Image from "next/image";

const methodologySteps = [
  {
    title: "Boundary",
    description: "Which operations and entities a figure covers.",
    icon: "/sustainability/icon-measure-boundary.svg",
  },
  {
    title: "Consolidation",
    description: "How data from different parts of the business is combined.",
    icon: "/sustainability/icon-measure-consolidation.svg",
  },
  {
    title: "Estimation",
    description: "When estimates are used, and how they’re marked.",
    icon: "/sustainability/icon-measure-estimation.svg",
  },
  {
    title: "Restatements",
    description: "Corrections are labelled, with the original period kept.",
    icon: "/sustainability/icon-measure-restatements.svg",
  },
  {
    title: "Assurance",
    description:
      "Whether a figure has been independently checked — shown per\nmetric.",
    icon: "/sustainability/icon-measure-assurance.svg",
  },
  {
    title: "Frameworks",
    description:
      "Each disclosure states which framework, if any, it follows — for\nexample IFRS S1/S2, GRI or the GHG Protocol.",
    icon: "/sustainability/icon-measure-frameworks.svg",
  },
] as const;

const formatFields = [
  { title: "Value", desc: "The figure" },
  { title: "Unit", desc: "e.g. tCO₂e" },
  { title: "Period", desc: "Reporting year" },
  { title: "Scope", desc: "What it covers" },
  { title: "Source", desc: "Where it came from" },
  { title: "Assurance", desc: "Checked or not" },
] as const;

export function MethodologySection() {
  return (
    <section
      id="how-we-measure"
      className="w-full scroll-mt-24 bg-[#03201F] px-5 py-[50px] sm:px-8 lg:px-[100px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(0, 0, 0, 0.2) 52%, rgba(2, 185, 157, 0.2) 90%)",
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[9px] lg:px-[32px]">
        <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.22em] text-[#9FE8C9]">
          How we measure
        </span>

        <h2 className="max-w-[760px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[44px]">
          Methodology before metrics
        </h2>

        <p className="max-w-[720px] pt-[3px] font-poppins text-[16px] font-normal leading-[28px] text-[#A9C4C2] sm:text-[17px]">
          Limits and choices are explained up front, so any figure can be read
          correctly.
        </p>

        {/* Funnel graphic + 6 methodology pillars */}
        <div className="grid grid-cols-1 items-center gap-10 pt-[10px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[48px]">
          <div className="flex justify-center">
            <Image
              src="/sustainability/measure-funnel-graphic.svg"
              alt="Data, Method, Review, Publish funnel"
              width={564}
              height={505}
              className="h-auto w-full max-w-[564px]"
            />
          </div>

          <ul className="flex flex-col">
            {methodologySteps.map((step) => (
              <li
                key={step.title}
                className="flex items-start gap-[16px] border-b border-[#D5E8E6] py-[18px]"
              >
                <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] bg-[#012226]">
                  <Image src={step.icon} alt="" width={20} height={20} />
                </div>
                <div className="flex flex-col gap-[1px]">
                  <h3 className="font-plus-jakarta text-[17px] font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="whitespace-pre-line font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#A9C4C2]">
                    {step.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Format card + explanation (#1588:8412) */}
        <div className="grid grid-cols-1 items-center gap-10 pt-[19px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[48px]">
          <div className="flex flex-col gap-[14px] rounded-[20px] border border-[#D5E8E6] bg-white p-[26px] shadow-[0px_24px_50px_0px_rgba(1,34,38,0.08)]">
            <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8A5A07]">
              Format — how every published metric will appear
            </span>

            <div className="grid grid-cols-2 gap-[10px] sm:grid-cols-3">
              {formatFields.map((field) => (
                <div
                  key={field.title}
                  className="flex flex-col gap-[3px] rounded-[12px] border border-dashed border-[#A8DDD6] bg-[#EEFAF8] px-[12px] pb-[14px] pt-[12px]"
                >
                  <span className="font-poppins text-[14px] font-bold text-[#012226]">
                    {field.title}
                  </span>
                  <span className="font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                    {field.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#C4D9D7]">
            No metric is published without all six parts. Until approved data
            exists,
            <br className="hidden xl:inline" /> metric cards on this page show
            “No approved data published yet”.
          </p>
        </div>
      </div>
    </section>
  );
}
