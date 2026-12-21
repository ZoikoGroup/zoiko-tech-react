import Image from "next/image";

const legendItems = [
  {
    color: "#1E6E73",
    label: "Value — what we believe",
  },
  {
    color: "#F2C978",
    label: "Policy — when approved",
  },
  {
    color: "#A8B4B6",
    label: "Deployed safeguard — when verified",
  },
] as const;

const principles = [
  {
    title: "Safety",
    description: "Designing AI features to avoid causing harm.",
    image: "/responsible-ai/rai-principle-safety.webp",
    icon: "/responsible-ai/rai-icon-safety.svg",
    rowTwo: false,
  },
  {
    title: "Fairness",
    description: "Working to identify and reduce unfair bias.",
    image: "/responsible-ai/rai-principle-fairness.webp",
    icon: "/responsible-ai/rai-icon-fairness.svg",
    rowTwo: false,
  },
  {
    title: "Transparency",
    description: "Being clear when and how AI is used.",
    image: "/responsible-ai/rai-principle-transparency.webp",
    icon: "/responsible-ai/rai-icon-transparency.svg",
    rowTwo: false,
  },
  {
    title: "Accountability",
    description: "Clear ownership for AI decisions and outcomes.",
    image: "/responsible-ai/rai-principle-accountability.webp",
    icon: "/responsible-ai/rai-icon-accountability.svg",
    rowTwo: true,
  },
  {
    title: "Privacy-aware design",
    description: "Handling data carefully throughout the AI lifecycle.",
    image: "/responsible-ai/rai-principle-privacy.webp",
    icon: "/responsible-ai/rai-icon-privacy.svg",
    rowTwo: true,
  },
  {
    title: "Human oversight",
    description: "Keeping people involved where it matters.",
    image: "/responsible-ai/rai-principle-oversight.webp",
    icon: "/responsible-ai/rai-icon-oversight.svg",
    rowTwo: true,
  },
] as const;

export function PrinciplesSection() {
  return (
    <section id="principles" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13226) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Principles
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Six commitments that guide our approach
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Values we hold. They describe intent — not a claim that every
            product fully implements them today.
          </p>
        </div>

        {/* Status Legend Pills (#1746:13238) */}
        <div className="flex flex-wrap items-center gap-[10px] pt-[44px]">
          {legendItems.map((item) => (
            <div
              key={item.label}
              className="inline-flex items-center gap-2 rounded-full border-[0.8px] border-[#D5E8E6] bg-white px-[14px] py-2"
            >
              <span
                className="h-[10px] w-[10px] shrink-0 rounded-[5px]"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* 6 Principle Split Cards (#1746:13248) */}
        <div className="mt-[28px] grid grid-cols-1 gap-[20px] md:grid-cols-2 lg:grid-cols-3">
          {principles.map((card) => (
            <article
              key={card.title}
              className={`grid grid-cols-1 overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] sm:grid-cols-[150px_minmax(0,1fr)] ${
                card.rowTwo ? "lg:min-h-[226.6px]" : "lg:min-h-[190px]"
              }`}
            >
              {/* Left Image + Icon Badge */}
              <div
                className={`relative h-[180px] w-full overflow-hidden sm:h-full ${
                  card.rowTwo ? "sm:min-h-[225px]" : "sm:min-h-[188.4px]"
                }`}
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 150px"
                  className="object-cover"
                />
                <div className="absolute left-3 top-3 z-10 grid h-[42px] w-[42px] place-items-center rounded-[12px] bg-white shadow-sm">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Right Content */}
              <div className="flex flex-col gap-2 p-5">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22]">
                  {card.title}
                </h3>
                <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                  {card.description}
                </p>
                <div className="mt-auto pt-2">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#17585C]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                      Value
                    </span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
