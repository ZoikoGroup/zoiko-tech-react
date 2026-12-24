import Image from "next/image";

export function ZoikoGroupHierarchySection() {
  return (
    <section
      id="structure"
      className="w-full py-20 lg:py-[96px]"
      style={{
        background: "linear-gradient(180deg, #F4FCFB 0%, #E9F8F5 100%)",
      }}
    >
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Corporate hierarchy
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1F22] sm:text-[42px]">
              How the structure reads
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A] lg:pb-1">
            A text-first view of the structure, showing only entities we can
            confirm.
          </p>
        </div>

        {/* 2-Column Content */}
        <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:mt-[44px] lg:grid-cols-2 lg:gap-[28px]">
          {/* Left Tree Card — matches Figma compact list tree */}
          <div className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px]">
            {/* Root Node: Zoiko Group */}
            <div className="flex flex-wrap items-center gap-[8px] px-[8px] py-[12px]">
              <span className="h-[10px] w-[10px] shrink-0 rounded-[5px] bg-[#C9A24A]" />
              <span className="font-[family-name:var(--font-poppins)] text-[15px] font-bold leading-[24.75px] text-[#0B1F22]">
                Zoiko Group
              </span>
              <span className="rounded-[6px] bg-[#E6F6F3] px-[8px] py-[3px] font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[#17585C]">
                GROUP
              </span>
            </div>

            {/* Dashed Branch Children */}
            <div className="ml-[42px] flex flex-col border-l-[1.6px] border-dashed border-[#EADFCB] pl-[10px] pt-[4px]">
              {/* Child 1: Zoiko Tech Inc. */}
              <div className="flex min-h-[48.75px] flex-wrap items-center gap-[8px] px-[8px]">
                <span className="h-[10px] w-[10px] shrink-0 rounded-[5px] bg-[#1E6E73]" />
                <span className="font-[family-name:var(--font-poppins)] text-[15px] font-bold leading-[24.75px] text-[#0B1F22]">
                  Zoiko Tech Inc.
                </span>
                <span className="rounded-[6px] bg-[#E6F6F3] px-[8px] py-[3px] font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[#17585C]">
                  CONFIRMED GROUP COMPANY
                </span>
              </div>

              {/* Child 2: Other group businesses */}
              <div className="flex min-h-[48.75px] flex-wrap items-center gap-[8px] px-[8px]">
                <span className="h-[10px] w-[10px] shrink-0 rounded-[5px] bg-[#1E6E73]" />
                <span className="font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#0B1F22]">
                  Other group businesses
                </span>
                <span className="rounded-[6px] bg-[#FFF3DA] px-[8px] py-[3px] font-[family-name:var(--font-poppins)] text-[10px] font-semibold uppercase leading-[1.4] tracking-[0.12em] text-[#8A5E00]">
                  PENDING VERIFICATION
                </span>
              </div>
            </div>
          </div>

          {/* Right Skyline Image */}
          <div className="relative min-h-[300px] overflow-hidden rounded-[24px] lg:h-[449.33px]">
            <Image
              src="/zoiko-group/hierarchy-skyline.webp"
              alt="City skyline representing corporate presence"
              fill
              sizes="(max-width: 1024px) 100vw, 674px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Bottom Amber Note Banner */}
        <div className="mt-[22px] flex items-center gap-[12px] rounded-[14px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <Image
            src="/zoiko-group/icon-info-amber.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
            Group locations don’t automatically establish a Zoiko Tech office,
            and partners aren’t subsidiaries unless evidenced.
          </p>
        </div>
      </div>
    </section>
  );
}
