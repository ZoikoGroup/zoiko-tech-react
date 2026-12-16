const STAGES = [
  {
    title: "Discover",
    description: "Find a role that fits.",
    icon: "/careers/icon-stage-1.svg",
    conditional: false,
  },
  {
    title: "Review the role",
    description: "Check location, arrangement and requirements.",
    icon: "/careers/icon-stage-2.svg",
    conditional: false,
  },
  {
    title: "Apply",
    description: "Through the official link on the listing.",
    icon: "/careers/icon-stage-3.svg",
    conditional: false,
  },
  {
    title: "Recruitment stages",
    description: "They vary by role and are explained as you go.",
    icon: "/careers/icon-stage-4.svg",
    conditional: true,
  },
  {
    title: "Candidate updates",
    description: "We contact you through official channels.",
    icon: "/careers/icon-stage-5.svg",
    conditional: false,
  },
];

export default function HowApplyingWorksSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="border-t border-[#D5E8E6] py-[50px] flex flex-col gap-10 lg:flex-row lg:gap-[56px]">
          {/* Left numbered column */}
          <div className="w-full lg:w-[300px] lg:shrink-0 flex flex-col gap-[10px]">
            <img
              src="/careers/num-03.svg"
              alt="03"
              width={145}
              height={97}
              className="shrink-0"
            />
            <h2 className="pt-[12.13px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              How applying
              <br className="hidden lg:block" /> works
            </h2>
            <p className="font-poppins text-[15.5px] font-normal leading-[25.58px] text-[#51666A]">
              Stages can vary by role. Each listing
              <br className="hidden lg:block" /> explains what applies.
            </p>
          </div>

          {/* Right vertical timeline */}
          <div className="min-w-0 flex-1 flex flex-col gap-[14px]">
            <ol className="relative flex flex-col">
              {/* Vertical gradient spine */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[10px] left-[28px] top-[10px] w-[2px]"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(30, 110, 115, 1) 0%, rgba(47, 224, 200, 1) 100%)",
                }}
              />

              {STAGES.map((stage) => (
                <li
                  key={stage.title}
                  className="relative z-10 flex items-center gap-[20px] py-[12px]"
                >
                  <div
                    className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full border-2 border-[#1E6E73] bg-white ${
                      stage.conditional ? "border-dashed" : "border-solid"
                    }`}
                  >
                    <img
                      src={stage.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-[2px] rounded-[16px] border border-[#D5E8E6] bg-white px-[20px] pt-[14px] pb-[15.39px]">
                    <div className="flex flex-wrap items-center gap-[8px]">
                      <h3 className="font-plus-jakarta text-[18px] font-bold text-[#0B1F22]">
                        {stage.title}
                      </h3>
                      {stage.conditional && (
                        <span className="inline-flex items-center rounded-[5px] bg-[#FBF2E1] px-[7px] pt-[2px] pb-[3px] font-poppins text-[10.5px] font-semibold leading-none tracking-[0.12em] text-[#8A5A07]">
                          CONDITIONAL
                        </span>
                      )}
                    </div>
                    <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
                      {stage.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="flex items-center justify-center gap-[8px] text-center">
              <img
                src="/careers/icon-info-muted.svg"
                alt=""
                width={17}
                height={20}
                className="shrink-0"
              />
              <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                We don’t promise response times unless a role states one.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
