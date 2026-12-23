import Image from "next/image";

const STRUCTURE_CARDS = [
  {
    icon: "/case-studies/icon-inside-1.svg",
    title: "Customer context",
    items: [
      "Approved customer identity",
      "Industry and geography",
      "Business challenge and scope",
    ],
  },
  {
    icon: "/case-studies/icon-inside-2.svg",
    title: "Approach & results",
    items: [
      "Implementation steps",
      "Validated metrics and method",
      "Time period and caveats",
    ],
  },
  {
    icon: "/case-studies/icon-inside-3.svg",
    title: "Permissions & next step",
    items: [
      "Approved quote and attribution",
      "Evidence review date",
      "Related content",
    ],
  },
] as const;

export function InsideCaseStudySection() {
  return (
    <section className="bg-white py-[50px]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12 mb-11">
          <div>
            <p className="font-poppins text-[14px] sm:text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A] mb-2">
              Inside a case study
            </p>
            <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              What each published story includes
            </h2>
          </div>
          <p className="font-poppins text-[16px] sm:text-[17px] leading-[1.65] text-[#51666A]">
            The detail page structure every story will follow.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {STRUCTURE_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-[22px] border border-[#D5E8E6] bg-white p-[26px] shadow-[0_10px_20px_0_rgba(0,0,0,0.06)]"
            >
              <div className="w-[50px] h-[50px] rounded-[14px] bg-[#012226] flex items-center justify-center">
                <Image
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                />
              </div>

              <h3 className="mt-3.5 font-plus-jakarta text-[19px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                {card.title}
              </h3>

              <ul className="mt-3 space-y-1.5">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="font-poppins text-[14px] leading-[1.65] text-[#51666A]"
                  >
                    <span className="text-[#1E6E73]">&mdash; </span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
