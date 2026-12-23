const INCIDENT_STEPS = [
  {
    icon: "/technology/ai-safety-governance/icon-incident-1.svg",
    title: "Detect",
    description: "Signals show unexpected behavior.",
  },
  {
    icon: "/technology/ai-safety-governance/icon-incident-2.svg",
    title: "Triage",
    description: "Assess severity and scope.",
  },
  {
    icon: "/technology/ai-safety-governance/icon-incident-3.svg",
    title: "Contain",
    description: "Limit or pause the system.",
  },
  {
    icon: "/technology/ai-safety-governance/icon-incident-4.svg",
    title: "Escalate",
    description: "Inform accountable owners.",
  },
  {
    icon: "/technology/ai-safety-governance/icon-incident-5.svg",
    title: "Learn",
    description: "Review and improve controls.",
  },
];

export default function IncidentsSection() {
  return (
    <section id="incidents" className="scroll-mt-40 bg-white py-[56px]">
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Monitoring &amp; incident response
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              When something goes wrong
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            An illustrative incident lifecycle &mdash; not a response-time
            commitment.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {INCIDENT_STEPS.map((step) => (
            <li
              key={step.title}
              className="rounded-[18px] border border-[#D5E8E6] bg-white p-5"
            >
              <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#EEFAF8]">
                <img
                  src={step.icon}
                  alt=""
                  width={20}
                  height={20}
                />
              </div>

              <h3 className="mt-3.5 font-plus-jakarta text-[16px] font-bold leading-[1.3em] text-[#0B1F22]">
                {step.title}
              </h3>

              <p className="mt-1 font-poppins text-[13.5px] leading-[21px] text-[#51666A]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
