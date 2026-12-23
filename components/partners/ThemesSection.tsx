import Image from "next/image";

const themeCards = [
  {
    title: "A broad platform portfolio",
    description:
      "Zoiko Tech builds enterprise software across AI, payments, workforce, communications and more.",
    image: "/partners/theme-portfolio.webp",
    icon: "/partners/icon-theme-portfolio.svg",
  },
  {
    title: "Organizations worldwide",
    description:
      "We serve businesses and public-sector organizations — so collaboration ideas can take many shapes.",
    image: "/partners/theme-organizations.webp",
    icon: "/partners/icon-theme-organizations.svg",
  },
  {
    title: "Governed relationships",
    description:
      "Every partnership is reviewed and agreed openly, with clear responsibilities on both sides.",
    image: "/partners/theme-governed.webp",
    icon: "/partners/icon-theme-governed.svg",
  },
] as const;

export function ThemesSection() {
  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Top Two-Column Header (#1722:6294) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              WHY CONNECT
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Three themes for collaboration
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Factual themes, not promised outcomes. Specific benefits are
            confirmed only through review and agreement.
          </p>
        </div>

        {/* Three Portrait Overlay Cards (#1722:6306) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {themeCards.map((card) => (
            <article
              key={card.title}
              className="relative flex h-[400px] flex-col justify-end overflow-hidden rounded-[24px] p-[26px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 377px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 20%, rgba(0, 20, 21, 0.92) 78%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-start">
                <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-[#2FE0C8]">
                  <img
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5"
                  />
                </div>
                <h3 className="mt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-white">
                  {card.title}
                </h3>
                <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#C4D9D7]">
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
