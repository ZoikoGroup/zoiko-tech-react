import Image from "next/image";

const VENDOR_QUESTIONS = [
  "Who trains, hosts and updates the model?",
  "What evaluation evidence can the vendor share?",
  "How are incidents reported to you?",
] as const;

const BORDER_QUESTIONS = [
  "Where is data processed and stored?",
  "Which jurisdictions’ rules apply?",
  "Who owns the legal assessment?",
] as const;

export function VendorsBordersSection() {
  return (
    <section
      id="vendors"
      className="py-[56px] scroll-mt-[120px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-10">
          <div>
            <p className="font-poppins text-[14px] sm:text-[17px] font-semibold tracking-[0.18em] uppercase text-[#51666A] mb-1.5">
              Third-party &amp; jurisdictional assessment
            </p>
            <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              Questions for vendors and borders
            </h2>
          </div>
          <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
            Legal assessment remains with your advisers.
          </p>
        </div>

        {/* 2 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Vendor responsibilities */}
          <div className="rounded-[22px] border border-[#D5E8E6] bg-white p-[26px] shadow-[0_8px_24px_0_rgba(1,34,38,0.03)]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-[12px] bg-[#EEF9F8] border border-[#D5ECE9] flex items-center justify-center shrink-0">
                <Image
                  src="/technology/ai-safety-governance/icon-vendor-building.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </div>
              <h3 className="text-[20px] font-bold text-[#012226]">
                Vendor responsibilities
              </h3>
            </div>
            <ul className="space-y-3.5">
              {VENDOR_QUESTIONS.map((q) => (
                <li key={q} className="flex items-start gap-3">
                  <Image
                    src="/technology/ai-safety-governance/icon-question-mark.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-1 shrink-0"
                  />
                  <span className="text-[15px] leading-[1.55] text-[#2B4346]">
                    {q}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Cross-border questions */}
          <div className="rounded-[22px] border border-[#D5E8E6] bg-white p-[26px] shadow-[0_8px_24px_0_rgba(1,34,38,0.03)]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-[12px] bg-[#EEF9F8] border border-[#D5ECE9] flex items-center justify-center shrink-0">
                <Image
                  src="/technology/ai-safety-governance/icon-globe-borders.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </div>
              <h3 className="text-[20px] font-bold text-[#012226]">
                Cross-border questions
              </h3>
            </div>
            <ul className="space-y-3.5">
              {BORDER_QUESTIONS.map((q) => (
                <li key={q} className="flex items-start gap-3">
                  <Image
                    src="/technology/ai-safety-governance/icon-question-mark.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-1 shrink-0"
                  />
                  <span className="text-[15px] leading-[1.55] text-[#2B4346]">
                    {q}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Dashed Source Register Banner */}
        <div className="mt-5 rounded-[20px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-6 flex flex-col sm:flex-row sm:items-center gap-4">
          <Image
            src="/technology/ai-safety-governance/icon-source-register.svg"
            alt=""
            width={34}
            height={34}
            className="shrink-0"
          />
          <p className="text-[15px] leading-[1.6] text-[#0B1F22]">
            <strong className="font-bold text-[#0B1F22]">Source register.</strong>{" "}
            No research, audits or frameworks are listed yet. Entries will show
            source, scope, date and expiry once permissioned.
          </p>
        </div>
      </div>
    </section>
  );
}
