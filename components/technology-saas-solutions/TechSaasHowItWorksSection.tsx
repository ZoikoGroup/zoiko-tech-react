import Image from "next/image";

const ENGAGEMENT_STEPS = [
  {
    title: "Discover",
    description: "Understand goals and constraints.",
    checkpoint: "Checkpoint: Is there a fit?",
    image: "/technology-saas-solutions/step-discover.webp",
  },
  {
    title: "Assess",
    description: "Review systems, data and risks.",
    checkpoint: "Checkpoint: Go / no-go",
    image: "/technology-saas-solutions/step-assess.webp",
  },
  {
    title: "Design",
    description: "Shape the solution and responsibilities.",
    checkpoint: "Checkpoint: Design approval",
    image: "/technology-saas-solutions/step-design.webp",
  },
  {
    title: "Integrate",
    description: "Connect through documented interfaces.",
    checkpoint: "Checkpoint: Integration tested",
    image: "/technology-saas-solutions/step-integrate.webp",
  },
  {
    title: "Operate & improve",
    description: "Run, measure and refine.",
    checkpoint: "Checkpoint: Ongoing review",
    image: "/technology-saas-solutions/step-operate.webp",
  },
];

export default function TechSaasHowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              How it works
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              A reference engagement pattern
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Illustrative, with decision checkpoints. Timelines and service levels come
            only from agreements.
          </p>
        </div>

        <ol className="relative mt-[44px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[60px] hidden h-[2px] bg-[#A8DDD6] lg:block"
          />
          {ENGAGEMENT_STEPS.map((step) => (
            <li
              key={step.title}
              className="relative z-10 flex flex-col items-center px-[14px] text-center"
            >
              <div className="relative h-[120px] w-[120px] overflow-hidden rounded-[60px] border-[4px] border-white bg-[#012226] shadow-[0_16px_30px_0_rgba(1,34,38,0.14),0_0_0_2px_#A8DDD6]">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
                <div className="absolute left-1/2 top-[74px] h-[34px] w-[34px] -translate-x-1/2 rounded-[17px] bg-[#012226]" />
              </div>

              <h3 className="mt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                {step.title}
              </h3>

              <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                {step.description}
              </p>

              <span className="mt-[8px] inline-block rounded-[6px] bg-[#FFF3DA] px-[8px] py-[4px] font-[family-name:var(--font-poppins)] text-[11.5px] font-normal leading-[18.98px] text-[#8A5E00]">
                {step.checkpoint}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
