import Image from "next/image";

const checklistItems = [
  {
    title: "Company registration details",
    description: "Legal name, registered address, registration number",
  },
  {
    title: "Tax information",
    description: "As required in your jurisdiction",
  },
  {
    title: "Insurance evidence",
    description: "Where relevant to the category",
  },
  {
    title: "Security & privacy posture",
    description: "For suppliers handling data or systems",
  },
  {
    title: "Policy acknowledgments",
    description: "Such as conduct and anti-corruption policies",
  },
  {
    title: "References or case material",
    description: "Only if requested",
  },
] as const;

export function EligibilitySection() {
  return (
    <section
      id="requirements"
      className="w-full scroll-mt-24 bg-white py-[72px] lg:py-[96px]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Eligibility &amp; documentation
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Information that may be requested
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Examples of evidence a procurement review often asks for. Actual
            requirements vary by category and jurisdiction and are confirmed
            during assessment.
          </p>
        </div>

        {/* Left checklist card + Right photo/security stack */}
        <div className="grid grid-cols-1 items-start gap-[36px] pt-[44px] lg:grid-cols-2 lg:gap-[40px]">
          {/* Left card */}
          <div className="rounded-[22px] border border-[#D5E8E6] bg-white px-[24px] pb-[26px] pt-[34px] shadow-[0px_30px_60px_0px_rgba(1,34,38,0.1)] sm:px-[30px] lg:min-h-[529.7px]">
            <div className="flex flex-wrap items-center justify-between gap-[12px]">
              <h3 className="font-plus-jakarta text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                Supplier checklist
              </h3>
              <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px] font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                <span className="h-[6px] w-[6px] rounded-full bg-[#51666A]" />
                Example only
              </span>
            </div>

            <ul className="pt-[14px]">
              {checklistItems.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-[12px] border-t border-dashed border-[#D5E8E6] py-[13px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[2px] h-[20px] w-[20px] shrink-0 rounded-[5px] border border-[#A8DDD6]"
                  />
                  <div className="min-w-0">
                    <span className="block font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                      {item.title}
                    </span>
                    <span className="block font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#51666A]">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right stack */}
          <div className="flex flex-col gap-[16px]">
            <div className="relative h-[280px] w-full overflow-hidden rounded-[22px] bg-[#012226] sm:h-[355px]">
              <Image
                src="/supplier/eligibility-docs.webp"
                alt="Business documents on a desk"
                fill
                sizes="(max-width: 1024px) 100vw, 568px"
                className="object-cover"
              />
            </div>

            <div className="flex items-start gap-[14px] rounded-[16px] bg-[#012226] px-[20px] py-[18px]">
              <Image
                src="/supplier/icon-upload-lock.svg"
                alt=""
                width={24}
                height={24}
                className="mt-[2px] shrink-0"
              />
              <div>
                <p className="font-poppins text-[14.5px] font-bold leading-[23.92px] text-white">
                  Please don’t upload anything here.
                </p>
                <p className="font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#C4D9D7]">
                  This page has no upload form. Share documents only when
                  Procurement requests them through an approved, secure route.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-[12px] rounded-[12px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
              <Image
                src="/supplier/icon-info-amber.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] shrink-0"
              />
              <p className="font-poppins text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
                No certification, diversity target or ESG standard is required
                or claimed here unless published in an approved policy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
