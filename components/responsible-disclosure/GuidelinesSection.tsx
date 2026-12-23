import Image from "next/image";

const pleaseDoItems = [
  "Act in good faith and avoid harm",
  "Use only your own accounts and test data",
  "Stop and report as soon as you find an issue",
  "Keep details confidential until it’s resolved",
] as const;

const pleaseDontItems = [
  "Access, change or delete other people’s data",
  "Disrupt services (no denial-of-service testing)",
  "Use social engineering or physical attacks",
  "Publicly disclose before coordination",
] as const;

export function GuidelinesSection() {
  return (
    <section
      id="reporting-guidelines"
      className="relative w-full overflow-hidden bg-[#001415] py-[50px]"
    >
      {/* Subtle Background Pattern (#1774:15334, NORMAL blend over #001415) */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <Image
          src="/responsible-disclosure/rd-guidelines-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1774:15337) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Policy &amp; authorization
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Reporting guidelines
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#A9C4C2] lg:self-end">
            Proposed good-faith guidance, pending Legal approval. Nothing here
            grants authorization to test, legal protection or a reward.
          </p>
        </div>

        {/* Do / Don't Comparison Grid (#1774:15346) */}
        <div className="mt-[44px] grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Please do (#1774:15347) */}
          <div className="rounded-[22px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.04] p-7">
            <div className="flex items-center gap-[10px]">
              <Image
                src="/responsible-disclosure/rd-icon-do.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                Please do
              </h3>
            </div>

            <ul className="flex flex-col gap-[10px] pt-[14px]">
              {pleaseDoItems.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/responsible-disclosure/rd-bullet-do.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#C4D9D7]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Please don't (#1774:15379) */}
          <div className="rounded-[22px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.04] p-7">
            <div className="flex items-center gap-[10px]">
              <Image
                src="/responsible-disclosure/rd-icon-dont.svg"
                alt=""
                width={20}
                height={20}
                aria-hidden="true"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                Please don’t
              </h3>
            </div>

            <ul className="flex flex-col gap-[10px] pt-[14px]">
              {pleaseDontItems.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/responsible-disclosure/rd-bullet-dont.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#C4D9D7]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* In Scope / Out of Scope Dashed Cards (#1774:15410) */}
        <div className="grid grid-cols-1 gap-4 pt-5 lg:grid-cols-2">
          <div className="rounded-[16px] border-[0.8px] border-dashed border-[#2FE0C8]/35 p-[18px]">
            <p className="pb-1 font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-white">
              In scope
            </p>
            <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#A9C4C2]">
              The approved asset-scope list isn’t published yet. Scope will be
              shown only once validated by Security.
            </p>
          </div>

          <div className="rounded-[16px] border-[0.8px] border-dashed border-[#2FE0C8]/35 p-[18px]">
            <p className="pb-1 font-[family-name:var(--font-poppins)] text-[14px] font-bold leading-[23.1px] text-white">
              Out of scope
            </p>
            <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#A9C4C2]">
              Testing restrictions will appear here once Legal approves the
              wording.
            </p>
          </div>
        </div>

        {/* Pending Legal Approval Amber Note (#1774:15424) */}
        <div className="pt-[22px]">
          <div className="flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F2C978]/30 bg-[#F2C978]/[0.08] px-[18px] py-[14px]">
            <Image
              src="/responsible-disclosure/rd-warning-18.svg"
              alt=""
              width={18}
              height={18}
              className="mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#F2DDAE]">
              Proposed wording — pending Legal approval. No safe harbor, bug
              bounty or testing authorization is offered on this page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
