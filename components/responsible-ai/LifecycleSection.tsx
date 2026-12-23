import Image from "next/image";

const stages = [
  {
    title: "Plan",
    description: "Define purpose, users and potential impacts.",
    image: "/responsible-ai/rai-stage-plan.webp",
  },
  {
    title: "Assess",
    description: "Identify risks and appropriate safeguards.",
    image: "/responsible-ai/rai-stage-assess.webp",
  },
  {
    title: "Test",
    description: "Evaluate behavior and limitations before release.",
    image: "/responsible-ai/rai-stage-test.webp",
  },
  {
    title: "Deploy",
    description: "Release with documentation and controls.",
    image: "/responsible-ai/rai-stage-deploy.webp",
  },
  {
    title: "Monitor & revise",
    description: "Watch real-world behavior and improve.",
    image: "/responsible-ai/rai-stage-monitor.webp",
  },
] as const;

export function LifecycleSection() {
  return (
    <section
      id="lifecycle"
      className="relative w-full overflow-hidden bg-[#001415] py-[50px]"
    >
      {/* Subtle Background Network Pattern (#1746:13350, NORMAL blend on top of #001415) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/responsible-ai/rai-lifecycle-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13353) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Governance lifecycle
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              A framework, stage by stage
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#A9C4C2] lg:self-end">
            This describes our governance framework. It isn’t a claim about a
            specific deployed process, test frequency or threshold.
          </p>
        </div>

        {/* 5 Connected Stage Columns (#1746:13364) */}
        <div className="mt-[44px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {stages.map((stage, idx) => (
            <div
              key={stage.title}
              className={`flex flex-col border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.03] px-5 py-[20px] ${
                idx === 0
                  ? "rounded-t-[20px] lg:rounded-l-[20px] lg:rounded-tr-none"
                  : "border-t-0 lg:border-l-0 lg:border-t-[0.8px]"
              } ${
                idx === stages.length - 1
                  ? "rounded-b-[20px] lg:rounded-r-[20px] lg:rounded-bl-none"
                  : ""
              }`}
            >
              <div
                className="relative h-[113px] w-full overflow-hidden rounded-[12px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={stage.image}
                  alt={stage.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 200px"
                  className="object-cover"
                />
              </div>

              <h3 className="pt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-white">
                {stage.title}
              </h3>

              <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#A9C4C2]">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
