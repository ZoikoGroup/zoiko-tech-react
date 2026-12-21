import Image from "next/image";

const procurementSteps = [
  {
    title: "Discover",
    description: "Understand categories and requirements on this page.",
    status: "Available now",
    statusTone: "mint",
    icon: "/supplier/step-num-01.svg",
  },
  {
    title: "Express interest",
    description: "Share basic details through an approved route.",
    status: "If enabled",
    statusTone: "amber",
    icon: "/supplier/step-num-02.svg",
  },
  {
    title: "Assessment",
    description: "Procurement reviews fit, evidence and risk.",
    status: "Indicative",
    statusTone: "amber",
    icon: "/supplier/step-num-03.svg",
  },
  {
    title: "Contracting",
    description: "A formal agreement, only if selected.",
    status: "If selected",
    statusTone: "amber",
    icon: "/supplier/step-num-04.svg",
  },
] as const;

export function ProcurementPathSection() {
  return (
    <section className="w-full bg-[#001415] py-[50px] lg:py-[72px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              How procurement works
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px]">
              An indicative path
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            Marked indicative until approved. No timelines, selection rates or
            payment terms are implied.
          </p>
        </div>

        {/* Connected 4 step cards with rotated diamond chevrons */}
        <ol className="grid grid-cols-1 pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
          {procurementSteps.map((step, idx) => {
            const isMint = step.statusTone === "mint";
            const roundedClass =
              idx === 0
                ? "rounded-t-[20px] sm:rounded-tl-[20px] sm:rounded-tr-none lg:rounded-l-[20px] lg:rounded-tr-none"
                : idx === procurementSteps.length - 1
                  ? "rounded-b-[20px] sm:rounded-br-[20px] sm:rounded-bl-none lg:rounded-r-[20px] lg:rounded-bl-none lg:border-l-0"
                  : "lg:border-l-0";

            return (
              <li
                key={step.title}
                className={`relative flex min-h-[277.8px] flex-col border border-[#2FE0C8]/22 bg-white/[0.03] px-[24px] pb-[26px] pt-[28px] lg:h-[277.8px] ${roundedClass}`}
              >
                <div className="pt-[14px]">
                  <Image
                    src={step.icon}
                    alt=""
                    width={245}
                    height={36}
                    className="h-[36px] w-auto"
                  />
                </div>

                <h3 className="pt-[10px] font-plus-jakarta text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                  {step.title}
                </h3>

                <p className="pt-[6px] font-poppins text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
                  {step.description}
                </p>

                <div className="mt-auto pt-[16px]">
                  <span
                    className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] ${
                      isMint
                        ? "bg-[#2FE0C8]/14 text-[#7FF0DD]"
                        : "bg-[#F2C978]/14 text-[#F2C978]"
                    }`}
                  >
                    <span
                      className={`h-[6px] w-[6px] rounded-full ${
                        isMint ? "bg-[#7FF0DD]" : "bg-[#F2C978]"
                      }`}
                    />
                    {step.status}
                  </span>
                </div>

                {idx < procurementSteps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-[18px] top-1/2 z-10 hidden h-[35.36px] w-[35.36px] -translate-y-1/2 rotate-45 border-r border-t border-[#2FE0C8]/40 bg-[#001415] lg:block"
                  />
                )}
              </li>
            );
          })}
        </ol>

        {/* Bottom 3-image strip (#1649:5768..5772) */}
        <div className="grid grid-cols-1 gap-[16px] pt-[28px] md:grid-cols-[2fr_1fr_1fr]">
          <div className="relative h-[220px] overflow-hidden rounded-[18px] bg-[#012226]">
            <Image
              src="/supplier/step-containers.webp"
              alt="Shipping containers at a port"
              fill
              sizes="(max-width: 768px) 100vw, 572px"
              className="object-cover"
            />
          </div>

          <div className="relative h-[220px] overflow-hidden rounded-[18px] bg-[#012226]">
            <Image
              src="/supplier/step-documents.webp"
              alt="Reviewing documents"
              fill
              sizes="(max-width: 768px) 100vw, 286px"
              className="object-cover"
            />
          </div>

          <div className="relative h-[220px] overflow-hidden rounded-[18px] bg-[#012226]">
            <Image
              src="/supplier/step-handshake.webp"
              alt="Handshake after agreement"
              fill
              sizes="(max-width: 768px) 100vw, 286px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
