import Image from "next/image";

const STEPS = [
  {
    step: 1,
    title: "Discover",
    description: "Map current work.",
    image: "/workforce-productivity/step-discover.webp",
  },
  {
    step: 2,
    title: "Assess",
    description: "Find the biggest friction.",
    image: "/workforce-productivity/step-assess.webp",
  },
  {
    step: 3,
    title: "Design",
    description: "Shape a better flow.",
    image: "/workforce-productivity/step-design.webp",
  },
  {
    step: 4,
    title: "Pilot",
    description: "Try it with one team.",
    image: "/workforce-productivity/step-pilot.webp",
  },
  {
    step: 5,
    title: "Measure",
    description: "Check what changed.",
    image: "/workforce-productivity/step-measure.webp",
  },
  {
    step: 6,
    title: "Scale",
    description: "Expand what works.",
    image: "/workforce-productivity/step-scale.webp",
  },
];

export default function WorkforceApproachSection() {
  return (
    <section
      id="approach"
      className="w-full py-[96px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Implementation approach
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Start small, measure, then scale
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            An illustrative delivery framework — not a guaranteed service commitment.
          </p>
        </div>

        <ol className="mt-[44px] grid grid-cols-1 gap-[12px] sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {STEPS.map((item) => (
            <li
              key={item.title}
              className="flex flex-col overflow-hidden rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white"
            >
              <div
                className="relative h-[110px] w-full"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 220px"
                  className="object-cover"
                />
                <span className="absolute left-[10px] top-[10px] flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#F2C978] font-[family-name:var(--font-plus-jakarta)] text-[13px] font-bold text-[#001415]">
                  {item.step}
                </span>
              </div>

              <div className="p-[14px]">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold leading-[17.92px] tracking-[-0.025em] text-[#0B1F22]">
                  {item.title}
                </h3>
                <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-[22px] flex items-center gap-[12px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <Image
            src="/workforce-productivity/icon-approach-notice.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
            Evidence: no verified customer example is published yet, so none is shown.
          </p>
        </div>
      </div>
    </section>
  );
}

