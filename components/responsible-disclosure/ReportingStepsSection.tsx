import Image from "next/image";

const steps = [
  {
    number: "01",
    title: "Check scope",
    description: "Confirm the asset is covered by the published policy.",
    image: "/responsible-disclosure/rd-step-1.webp",
  },
  {
    number: "02",
    title: "Prepare a minimal reproduction",
    description: "Just enough to show the issue — no real user data.",
    image: "/responsible-disclosure/rd-step-2.webp",
  },
  {
    number: "03",
    title: "Submit securely",
    description: "Use only the verified reporting channel.",
    image: "/responsible-disclosure/rd-step-3.webp",
  },
  {
    number: "04",
    title: "Keep your reference",
    description: "Note any reference you receive for follow-up.",
    image: "/responsible-disclosure/rd-step-4.webp",
  },
] as const;

export function ReportingStepsSection() {
  return (
    <section id="how-to-report" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1774:15438) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              How to report
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Four careful steps
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            A simple sequence that keeps you, our users and our systems safe.
          </p>
        </div>

        {/* 4 Step Cards Grid (#1774:15447) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white"
            >
              <div
                className="relative h-[140px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 281px"
                  className="object-cover"
                />
                <span className="absolute left-[14px] top-[14px] z-10 grid h-[38px] w-[38px] place-items-center rounded-full bg-[#2FE0C8] font-[family-name:var(--font-plus-jakarta)] text-[13px] font-bold text-[#001415]">
                  {step.number}
                </span>
              </div>

              <div className="flex flex-col p-5">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                  {step.title}
                </h3>
                <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
