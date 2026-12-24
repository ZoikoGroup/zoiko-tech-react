const EXPLAINER_CARDS = [
  {
    question: "Who is Zoiko Group?",
    body: "The group of which Zoiko Tech is a member. A fuller group description will appear once approved by Legal and Brand.",
    badge: "DESCRIPTION PENDING",
    badgeStyle: "bg-[#FFF3DA] text-[#8A5E00]",
    dotColor: "bg-[#8A5E00]",
    titleClass: "",
  },
  {
    question: "How does Zoiko Tech relate?",
    body: "Zoiko Tech Inc. is a Zoiko Group company, as stated in its published corporate information.",
    badge: "CONFIRMED",
    badgeStyle: "bg-[#E6F6F3] text-[#17585C]",
    dotColor: "bg-[#17585C]",
    titleClass: "",
  },
  {
    question: "Does group membership change my contract?",
    body: "No. Zoiko Tech’s contracts, products, policies and support remain Zoiko Tech’s own.",
    badge: "ENTITY-SPECIFIC",
    badgeStyle: "bg-[#E6F6F3] text-[#17585C]",
    dotColor: "bg-[#17585C]",
    titleClass: "max-w-[355px]",
  },
];

export function ZoikoGroupRelationshipSection() {
  return (
    <section id="relationship" className="w-full bg-white py-20 lg:py-[96px]">
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Relationship explainer
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Three questions, short answers
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Evidence-backed where it’s confirmed — and labelled where it isn’t.
          </p>
        </div>

        {/* 3 Cards */}
        <div className="mt-10 grid grid-cols-1 gap-[18px] md:grid-cols-3 lg:mt-[44px]">
          {EXPLAINER_CARDS.map((card) => (
            <article
              key={card.question}
              className="relative flex min-h-[196.65px] flex-col items-start overflow-hidden rounded-[24px] border-[0.8px] border-[#EADFCB] bg-white p-[28.8px]"
            >
              {/* Q Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[22px] top-[12.8px] select-none font-[family-name:var(--font-plus-jakarta)] text-[60px] font-extrabold leading-[60px] text-[#F6EEDC]"
              >
                Q
              </span>

              <div className="relative z-10 w-full">
                <h3
                  className={`font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22] ${card.titleClass}`}
                >
                  {card.question}
                </h3>
                <p className="mt-[8px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                  {card.body}
                </p>
              </div>

              <div className="relative z-10 mt-[12px]">
                <span
                  className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] ${card.badgeStyle}`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-[6px] w-[6px] shrink-0 rounded-full ${card.dotColor}`}
                  />
                  {card.badge}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
