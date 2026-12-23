const ROLE_CARDS = [
  {
    href: "#lifecycle",
    image: "/technology/ai-safety-governance/role-governance.webp",
    icon: "/technology/ai-safety-governance/icon-role-governance.svg",
    title: "Governance",
    question: "\u201cWho approves AI use cases?\u201d",
  },
  {
    href: "#risk",
    image: "/technology/ai-safety-governance/role-risk.webp",
    icon: "/technology/ai-safety-governance/icon-role-risk.svg",
    title: "Risk",
    question: "\u201cHow is risk classified?\u201d",
  },
  {
    href: "#scope",
    image: "/technology/ai-safety-governance/role-legal.webp",
    icon: "/technology/ai-safety-governance/icon-role-legal.svg",
    title: "Legal",
    question: "\u201cWhat does this not certify?\u201d",
  },
  {
    href: "#evaluation",
    image: "/technology/ai-safety-governance/role-engineering.webp",
    icon: "/technology/ai-safety-governance/icon-role-engineering.svg",
    title: "Engineering",
    question: "\u201cWhat evidence do tests need?\u201d",
  },
  {
    href: "#vendors",
    image: "/technology/ai-safety-governance/role-procurement.webp",
    icon: "/technology/ai-safety-governance/icon-role-procurement.svg",
    title: "Procurement",
    question: "\u201cWhat about third-party models?\u201d",
  },
];

export default function RolesSection() {
  return (
    <section id="roles" className="scroll-mt-40 bg-white py-[50px]">
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Who it&rsquo;s for
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Start with your question
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Five roles, five common questions.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {ROLE_CARDS.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="group relative flex h-[290px] flex-col justify-end overflow-hidden rounded-[20px] bg-[#012226]"
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(1, 34, 38, 0.12) 0%, rgba(1, 34, 38, 0.86) 65%, rgba(1, 34, 38, 0.96) 100%)",
                }}
              />

              <div className="relative z-10 p-[18px]">
                <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[12px] bg-[#2FE0C8]/[0.16]">
                  <img
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                  />
                </div>
                <h3 className="mt-2.5 font-plus-jakarta text-[19px] font-bold leading-[1.3em] text-white">
                  {card.title}
                </h3>
                <p
                  className="mt-1 font-poppins text-[13.5px] leading-[20px] text-[#C4D9D7]"
                  style={{ color: "#C4D9D7" }}
                >
                  {card.question}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
