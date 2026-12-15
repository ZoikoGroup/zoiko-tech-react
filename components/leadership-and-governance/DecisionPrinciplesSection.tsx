const PRINCIPLES = [
  {
    number: "01",
    title: "Accountability",
    description: (
      <>
        Every decision has a named
        <br className="hidden lg:block" /> owner who answers for it.
      </>
    ),
    icon: "/leadership-and-governance/icon-principle-1.svg",
  },
  {
    number: "02",
    title: "Evidence",
    description: (
      <>
        Decisions and claims are
        <br className="hidden lg:block" /> backed by records that
        <br className="hidden lg:block" /> can be checked.
      </>
    ),
    icon: "/leadership-and-governance/icon-principle-2.svg",
  },
  {
    number: "03",
    title: "Proportionality",
    description: (
      <>
        Controls match the level
        <br className="hidden lg:block" /> of risk — more for higher-
        <br className="hidden lg:block" />
        impact decisions.
      </>
    ),
    icon: "/leadership-and-governance/icon-principle-3.svg",
  },
  {
    number: "04",
    title: (
      <>
        Human
        <br className="hidden lg:block" /> responsibility
      </>
    ),
    description: (
      <>
        People stay responsible
        <br className="hidden lg:block" /> for outcomes, including
        <br className="hidden lg:block" /> AI-assisted ones.
      </>
    ),
    icon: "/leadership-and-governance/icon-principle-4.svg",
  },
  {
    number: "05",
    title: "Legal & ethical limits",
    description: (
      <>
        Decisions stay within
        <br className="hidden lg:block" /> applicable law and our
        <br className="hidden lg:block" /> ethical commitments.
      </>
    ),
    icon: "/leadership-and-governance/icon-principle-5.svg",
  },
];

export default function DecisionPrinciplesSection() {
  return (
    <section
      id="decision-principles"
      className="w-full bg-white py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Decision principles
          </p>
          <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] sm:leading-[47px] tracking-[-0.025em] text-[#0B1F22]">
            Five principles behind every decision
          </h2>
        </div>

        <div className="border-t-2 border-[#012226] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
          {PRINCIPLES.map((item, idx) => (
            <div
              key={item.number}
              className={`flex flex-col gap-[7px] pt-[31px] pb-[34px] ${
                idx === 0
                  ? "pl-0 pr-[22px]"
                  : "border-t border-[#D5E8E6] lg:border-t-0 lg:border-l lg:border-[#D5E8E6] lg:px-[22px]"
              }`}
            >
              <span className="font-poppins text-[12px] font-semibold leading-[12px] tracking-[0.14em] text-[#1E6E73]">
                {item.number}
              </span>
              <h3 className="font-plus-jakarta text-[20px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                {item.title}
              </h3>
              <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A] lg:tracking-[-0.01em]">
                {item.description}
              </p>
              <img
                src={item.icon}
                alt=""
                width={28}
                height={28}
                className="mt-[4px] shrink-0"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
