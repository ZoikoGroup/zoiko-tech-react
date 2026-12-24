import Image from "next/image";

const MISSION_CARDS = [
  {
    eyebrow: "ZOIKO TECH",
    eyebrowColor: "text-[#F2C978]",
    title: "Engineering the future",
    subtitle: "Across borders. At scale.",
    image: "/zoiko-group/mission-engineering.webp",
  },
  {
    eyebrow: "ZOIKO TECH",
    eyebrowColor: "text-[#F2C978]",
    title: "Say only what’s true",
    subtitle: "Claims need an owner, scope and evidence.",
    image: "/zoiko-group/mission-true.webp",
  },
  {
    eyebrow: "ZOIKO GROUP",
    eyebrowColor: "text-[#F2C978]",
    title: "Group values",
    subtitle: "Pending approval — not shown until confirmed.",
    image: "/zoiko-group/mission-values.webp",
  },
];

export function ZoikoGroupMissionSection() {
  return (
    <section className="w-full bg-[#001415] py-20 lg:py-[96px]">
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Mission &amp; principles
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
              Group statements vs Zoiko Tech statements
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2] lg:pb-1">
            Group values will appear once approved. Zoiko Tech’s own principles
            are shown here and labelled as such.
          </p>
        </div>

        {/* 3 Dark Overlay Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-[44px]">
          {MISSION_CARDS.map((card) => (
            <article
              key={card.title}
              className="group relative h-[280px] overflow-hidden rounded-[22px] bg-[#012226]"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 448px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 25%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-[22px]">
                <p
                  className={`font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.18em] ${card.eyebrowColor}`}
                >
                  {card.eyebrow}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                  {card.title}
                </h3>
                <p className="mt-1.5 font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[1.5] text-[#C4D9D7]">
                  {card.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
