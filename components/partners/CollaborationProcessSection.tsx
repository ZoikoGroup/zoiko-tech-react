import Image from "next/image";

const STEPS = [
  {
    step: "STEP 01",
    title: "Express interest",
    description: "Share your organization and\ngoals through the form.",
    icon: "/partners/icon-step-1.svg",
  },
  {
    step: "STEP 02",
    title: "Initial review",
    description: "We check fit with our\napproved partnership paths.",
    icon: "/partners/icon-step-2.svg",
  },
  {
    step: "STEP 03",
    title: "Discovery",
    description: "If there’s potential fit, we\ndiscuss the opportunity.",
    icon: "/partners/icon-step-3.svg",
  },
  {
    step: "STEP 04",
    title: "Evaluation",
    description: "Both sides assess\ncapabilities and readiness.",
    icon: "/partners/icon-step-4.svg",
  },
  {
    step: "STEP 05",
    title: "Agreement",
    description: "Any partnership is set out in\na formal agreement.",
    icon: "/partners/icon-step-5.svg",
  },
];

export default function CollaborationProcessSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#062628] py-[50px] text-white">
      {/* Topographic contour overlay */}
      <Image
        src="/partners/dark-pattern-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover opacity-55 mix-blend-screen"
      />

      <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-[36px] px-6 sm:px-[32px]">
        {/* Header row */}
        <div className="flex flex-wrap items-end justify-between gap-[24px]">
          <div className="flex flex-col gap-[10px]">
            <span className="pb-[1px] font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2FE0C8]">
              How collaboration works
            </span>
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px]">
              From first conversation to
              <br />
              agreement
            </h2>
          </div>

          <p className="max-w-[420px] font-poppins text-[16px] font-normal leading-[1.65] text-[#A9C4C2]">
            A high-level view. There are no fixed timelines, and
            <br className="hidden sm:block" /> not every conversation leads to a
            partnership.
          </p>
        </div>

        {/* 5-step process timeline */}
        <div className="relative pt-[4px]">
          {/* Dashed wave connector SVG on desktop */}
          <img
            src="/partners/process-connector.svg"
            alt=""
            aria-hidden="true"
            width={1176}
            height={90}
            className="pointer-events-none absolute left-0 top-[4px] hidden h-[90px] w-full object-contain lg:block"
          />

          <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {STEPS.map((item) => (
              <li
                key={item.step}
                className="relative flex flex-col items-start px-0 lg:px-[16px]"
              >
                {/* Rotated diamond icon badge matching Figma (54x54 rotated -> 76.37 bounding box) */}
                <div className="mb-[26px] flex h-[76.37px] w-[76.37px] items-center justify-center lg:mb-[40px]">
                  <div className="flex h-[54px] w-[54px] rotate-45 items-center justify-center rounded-[16px] border border-[#2FE0C8] bg-[#03292C]">
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="-rotate-45 shrink-0"
                    />
                  </div>
                </div>

                <span className="font-poppins text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                  {item.step}
                </span>

                <h3 className="pt-[5.39px] font-plus-jakarta text-[19px] font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-[5px] whitespace-pre-line font-poppins text-[14px] font-normal leading-[1.65] text-[#A9C4C2]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Bottom disclaimer line */}
        <div className="flex items-start gap-[8px]">
          <Image
            src="/partners/icon-info-mint.svg"
            alt=""
            width={16}
            height={20}
            className="mt-[1px] shrink-0"
          />
          <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#8FB0AD]">
            We don’t promise response times, leads, revenue, co-selling,
            marketplace access or geographic rights.
          </p>
        </div>
      </div>
    </section>
  );
}
