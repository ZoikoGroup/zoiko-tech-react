import Image from "next/image";

const limitations = [
  "Outputs can be inaccurate, incomplete or out of date",
  "Results can reflect bias present in data",
  "AI may sound confident even when it’s wrong",
  "It may not understand your specific context",
] as const;

const appropriateUses = [
  "Review important outputs before relying on them",
  "Keep a person involved in consequential decisions",
  "Don’t share sensitive data unless the product allows it",
  "Report output that seems harmful or wrong",
] as const;

export function TransparencyLimitationsSection() {
  return (
    <section
      id="transparency-limitations"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13650) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Transparency &amp; limitations
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px] lg:whitespace-nowrap">
              What AI can — and can’t —do
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Limitations get the same prominence as capabilities.
          </p>
        </div>

        {/* Two Side-by-Side Cards (#1746:13659) */}
        <div className="mt-7 grid grid-cols-1 gap-[20px] lg:grid-cols-2">
          {/* Card 1: Known limitations of AI */}
          <div className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[28px]">
            <div className="flex items-center gap-[10px]">
              <Image
                src="/responsible-ai/rai-icon-limitations.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                Known limitations of AI
              </h3>
            </div>

            <ul className="flex flex-col gap-[10px] pt-[14px]">
              {limitations.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/responsible-ai/rai-list-icon-1.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Appropriate use */}
          <div className="rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[28px]">
            <div className="flex items-center gap-[10px]">
              <Image
                src="/responsible-ai/rai-icon-appropriate.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                Appropriate use
              </h3>
            </div>

            <ul className="flex flex-col gap-[10px] pt-[14px]">
              {appropriateUses.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/responsible-ai/rai-list-icon-2.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
