const OVERSIGHT_CARDS = [
  {
    image: "/technology/ai-safety-governance/oversight-thresholds.webp",
    icon: "/technology/ai-safety-governance/icon-oversight-1.svg",
    title: "Approval thresholds",
    description: "Decisions above a threshold need a person.",
  },
  {
    image: "/technology/ai-safety-governance/oversight-review.webp",
    icon: "/technology/ai-safety-governance/icon-oversight-2.svg",
    title: "Human review",
    description: "People check outputs that matter.",
  },
  {
    image: "/technology/ai-safety-governance/oversight-override.webp",
    icon: "/technology/ai-safety-governance/icon-oversight-3.svg",
    title: "Override",
    description: "People can stop or reverse actions.",
  },
  {
    image: "/technology/ai-safety-governance/oversight-escalation.webp",
    icon: "/technology/ai-safety-governance/icon-oversight-4.svg",
    title: "Escalation",
    description: "Clear routes to senior owners.",
  },
  {
    image: "/technology/ai-safety-governance/oversight-audit.webp",
    icon: "/technology/ai-safety-governance/icon-oversight-5.svg",
    title: "Audit trail",
    description: "A record of who decided what.",
  },
];

export default function HumanOversightSection() {
  return (
    <section id="oversight" className="scroll-mt-40 bg-white py-[64px] lg:py-[96px]">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[32px]">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Human oversight
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Where people stay in control
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Control concepts &mdash; applied by design, not assumed.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {OVERSIGHT_CARDS.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              <img
                src={card.image}
                alt={card.title}
                className="h-[115px] w-full object-cover"
              />
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <img
                    src={card.icon}
                    alt=""
                    width={18}
                    height={18}
                    className="shrink-0"
                  />
                  <h3 className="font-plus-jakarta text-[15px] font-bold leading-[1.3em] text-[#0B1F22]">
                    {card.title}
                  </h3>
                </div>
                <p className="mt-1.5 font-poppins text-[13px] leading-[20px] text-[#51666A]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
