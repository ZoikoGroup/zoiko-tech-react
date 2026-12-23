const RISK_DIMENSIONS = [
  {
    icon: "/technology/ai-safety-governance/icon-risk-1.svg",
    title: "Safety",
    question: "Could it cause harm?",
  },
  {
    icon: "/technology/ai-safety-governance/icon-risk-2.svg",
    title: "Fairness",
    question: "Could it treat groups unfairly?",
  },
  {
    icon: "/technology/ai-safety-governance/icon-risk-3.svg",
    title: "Privacy",
    question: "What personal data is involved?",
  },
  {
    icon: "/technology/ai-safety-governance/icon-risk-4.svg",
    title: "Security",
    question: "Could it be attacked or leak?",
  },
  {
    icon: "/technology/ai-safety-governance/icon-risk-5.svg",
    title: "Misuse",
    question: "Could it be used for harm?",
  },
  {
    icon: "/technology/ai-safety-governance/icon-risk-6.svg",
    title: "Legal",
    question: "Which obligations apply?",
  },
  {
    icon: "/technology/ai-safety-governance/icon-risk-7.svg",
    title: "Operational",
    question: "What happens if it fails?",
  },
];

export default function RiskClassificationSection() {
  return (
    <section
      id="risk"
      className="scroll-mt-40 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Risk classification
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Seven dimensions people assess
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            No automatic risk score &mdash; classification is a reviewed human
            judgment.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {RISK_DIMENSIONS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center rounded-[16px] border border-[#D5E8E6] bg-white px-3.5 py-[18px] text-center"
            >
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#EEFAF8]">
                <img
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                />
              </div>
              <h3 className="mt-2.5 font-plus-jakarta text-[15px] font-bold leading-[1.3em] text-[#0B1F22]">
                {item.title}
              </h3>
              <p className="mt-1 font-poppins text-[12.5px] leading-[18.5px] text-[#51666A]">
                {item.question}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3 rounded-[12px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-3.5">
          <img
            src="/technology/ai-safety-governance/icon-risk-warning.svg"
            alt=""
            width={18}
            height={18}
            className="shrink-0"
          />
          <p className="font-poppins text-[14px] leading-[21.7px] text-[#6B5216]">
            Risk matrices on this page do not convey approval or compliance
            status.
          </p>
        </div>
      </div>
    </section>
  );
}
