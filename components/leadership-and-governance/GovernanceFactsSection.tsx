import Link from "next/link";

const FACTS = [
  {
    question: "Who leads Zoiko Tech?",
    answer: (
      <>
        Approved leadership profiles
        <br className="hidden lg:block" /> are published on this page
        <br className="hidden lg:block" /> once verified.
      </>
    ),
    linkLabel: "Leadership",
    href: "#leadership",
  },
  {
    question: (
      <>
        How is governance
        <br className="hidden lg:block" /> information kept current?
      </>
    ),
    answer: (
      <>
        Every record has effective and
        <br className="hidden lg:block" /> review dates; outdated records
        <br className="hidden lg:block" /> are removed.
      </>
    ),
    linkLabel: "Disclosures",
    href: "#disclosures",
  },
  {
    question: (
      <>
        Where is technology
        <br className="hidden lg:block" /> oversight explained?
      </>
    ),
    answer: (
      <>
        In Technology Strategy and the
        <br className="hidden lg:block" /> Trust Center, by topic.
      </>
    ),
    linkLabel: "Technology Strategy",
    href: "/strategy",
  },
  {
    question: "How do I report a concern?",
    answer: (
      <>
        Use Contact Us, or Responsible
        <br className="hidden lg:block" /> Disclosure for security issues.
      </>
    ),
    linkLabel: "Contact Us",
    href: "/contact-us",
  },
];

export default function GovernanceFactsSection() {
  return (
    <section
      id="at-a-glance"
      className="w-full bg-white pt-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            At a glance
          </p>
          <h2 className="font-plus-jakarta text-[34px] sm:text-[42px] font-bold leading-[1.12] sm:leading-[47px] tracking-[-0.025em] text-[#0B1F22]">
            Governance facts
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {FACTS.map((fact) => (
            <div
              key={fact.linkLabel}
              className="flex flex-col justify-between gap-[14px] rounded-[20px] bg-[#012226] p-[24px]"
            >
              <div className="flex flex-col gap-[10px]">
                <h3 className="font-plus-jakarta text-[17px] font-bold leading-[22px] tracking-[-0.025em] text-white">
                  {fact.question}
                </h3>
                <p className="font-poppins text-[14.5px] font-normal leading-[24px] text-[#95B9BF] lg:tracking-[-0.01em]">
                  {fact.answer}
                </p>
              </div>

              <Link
                href={fact.href}
                className="inline-flex items-center gap-[5px] font-poppins text-[14px] font-semibold leading-[23px] text-[#2FE0C8] hover:opacity-85 transition-opacity"
              >
                <span>{fact.linkLabel}</span>
                <img
                  src="/leadership-and-governance/icon-arrow-right-sm-mint.svg"
                  alt=""
                  width={15}
                  height={15}
                  className="shrink-0"
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
