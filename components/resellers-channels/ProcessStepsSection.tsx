import Image from "next/image";

const collaborationSteps = [
  {
    title: "Explore",
    description: "Read about models and fit.",
    image: "/resellers-channels/step-explore.webp",
    note: null,
  },
  {
    title: "Discuss fit",
    description: "Share context through the inquiry route.",
    image: "/resellers-channels/step-discuss.webp",
    note: null,
  },
  {
    title: "Due diligence",
    description: "Both sides review suitability.",
    image: "/resellers-channels/step-diligence.webp",
    note: null,
  },
  {
    title: "Agreement",
    description: "A separate, signed agreement.",
    image: "/resellers-channels/step-agreement.webp",
    note: "If approved",
  },
  {
    title: "Enablement",
    description: "Approved onboarding and resources.",
    image: "/resellers-channels/step-enablement.webp",
    note: "If approved",
  },
] as const;

export function ProcessStepsSection() {
  return (
    <section className="w-full bg-[#001415] py-[96px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              How collaboration works
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px]">
              From first look to enablement
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            An indicative sequence — no timelines, approval rates or guarantees
            are implied.
          </p>
        </div>

        {/* 5 circular step nodes */}
        <div className="relative pt-[44px]">
          {/* Horizontal connecting line behind circles on desktop (#1649:4524) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[118px] hidden h-[2px] bg-[#2FE0C8]/25 lg:block"
          />

          <ol className="relative z-10 grid grid-cols-1 gap-[32px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-[16px]">
            {collaborationSteps.map((step) => (
              <li key={step.title} className="flex flex-col items-center">
                <div className="relative">
                  <div className="relative h-[150px] w-[150px] overflow-hidden rounded-full border-[4px] border-[#2FE0C8]/50 bg-[#012226] shadow-[0px_0px_0px_8px_rgba(47,224,200,0.08)]">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      sizes="150px"
                      className="object-cover"
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute right-[2px] top-[6px] h-[36px] w-[36px] rounded-full bg-[#2FE0C8]"
                  />
                </div>

                <h3 className="pt-[18px] text-center font-plus-jakarta text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-white">
                  {step.title}
                </h3>

                <p className="max-w-[222.4px] pt-[6px] text-center font-poppins text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
                  {step.description}
                </p>

                {step.note && (
                  <span className="pt-[8px] text-center font-poppins text-[11px] font-normal uppercase leading-[18.15px] tracking-[0.1em] text-[#F2C978]">
                    {step.note}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
