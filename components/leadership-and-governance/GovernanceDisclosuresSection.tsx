const DISCLOSURES = [
  "Governance policies",
  "Charters",
  "Public statements",
  "Reports",
];

export default function GovernanceDisclosuresSection() {
  return (
    <section
      id="disclosures"
      className="w-full bg-[#EEFAF8] py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="max-w-[760px] flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Governance disclosures
          </p>
          <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] sm:leading-[47px] tracking-[-0.025em] text-[#0B1F22]">
            Policies, charters and statements
          </h2>
          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Approved documents are listed with their version and effective date.
          </p>
        </div>

        <div className="overflow-hidden rounded-[24px] border border-[#D5E8E6] bg-white">
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              <div className="grid grid-cols-[1.31fr_1fr_1.28fr] bg-[#EEFAF8] border-b border-[#D5E8E6]">
                <div className="px-[22px] py-[16px] font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.12em] text-[#51666A]">
                  Document type
                </div>
                <div className="px-[22px] py-[16px] font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.12em] text-[#51666A]">
                  Status
                </div>
                <div className="px-[22px] py-[16px] font-poppins text-[11.5px] font-semibold uppercase leading-[18.98px] tracking-[0.12em] text-[#51666A]">
                  Version · effective date
                </div>
              </div>

              {DISCLOSURES.map((docType, index) => (
                <div
                  key={docType}
                  className={`grid grid-cols-[1.31fr_1fr_1.28fr] items-center ${
                    index < DISCLOSURES.length - 1
                      ? "border-b border-[#D5E8E6]"
                      : ""
                  }`}
                >
                  <div className="flex items-center gap-[10px] px-[22px] py-[18px]">
                    <img
                      src="/leadership-and-governance/icon-doc.svg"
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                    <span className="font-poppins text-[15px] font-semibold leading-[24.75px] text-[#0B1F22]">
                      {docType}
                    </span>
                  </div>
                  <div className="px-[22px] py-[16.5px]">
                    <span className="inline-flex items-center rounded-full bg-[#F2F5F6] px-[10px] py-[4px] font-poppins text-[12.5px] font-semibold leading-[20.63px] text-[#51666A]">
                      Not yet published
                    </span>
                  </div>
                  <div className="px-[22px] py-[18px] font-poppins text-[15px] font-normal leading-[24.75px] text-[#0B1F22]">
                    —
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-[10px] border-t border-[#D5E8E6] bg-[#EEFAF8] px-[22px] py-[16px]">
            <img
              src="/leadership-and-governance/icon-info-circle.svg"
              alt=""
              width={18}
              height={20}
              className="shrink-0"
            />
            <p className="font-poppins text-[14px] font-normal leading-[23.1px] text-[#51666A]">
              Documents appear here only once approved. Withdrawn or expired documents are removed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
