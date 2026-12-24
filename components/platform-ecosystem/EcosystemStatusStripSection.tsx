import Image from "next/image";

const STATUS_CARDS = [
  {
    badge: "Live",
    description: "Generally available — subject to market availability.",
    bg: "bg-[#E6F6F3]",
    dot: "bg-[#17585C]",
    text: "text-[#17585C]",
  },
  {
    badge: "Beta",
    description: "Available for early use; features may change.",
    bg: "bg-[#EAF0FF]",
    dot: "bg-[#304C9A]",
    text: "text-[#304C9A]",
  },
  {
    badge: "Not confirmed",
    description: "Status not yet verified — shown on every platform today.",
    bg: "bg-[#EEF1F2]",
    dot: "bg-[#51666A]",
    text: "text-[#51666A]",
  },
];

const PHOTO_STRIP = [
  {
    eyebrow: "INFRASTRUCTURE",
    caption: "Foundations",
    image: "/platform-ecosystem/strip-infrastructure.webp",
  },
  {
    eyebrow: "FINANCE",
    caption: "Money in motion",
    image: "/platform-ecosystem/strip-finance.webp",
  },
  {
    eyebrow: "COMMUNICATIONS",
    caption: "Customer conversations",
    image: "/platform-ecosystem/strip-communications.webp",
  },
  {
    eyebrow: "INTELLIGENCE",
    caption: "Data and AI",
    image: "/platform-ecosystem/strip-intelligence.webp",
  },
];

export default function EcosystemStatusStripSection() {
  return (
    <>
      <section id="status" className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Status legend
              </p>
              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
                What the labels mean
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Lifecycle labels appear on each platform once confirmed by its
              product team.
            </p>
          </div>

          <div className="mt-[44px] grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {STATUS_CARDS.map((card) => (
              <div
                key={card.badge}
                className="flex flex-col rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-[20px]"
              >
                <div>
                  <span
                    className={`inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px] ${card.bg}`}
                  >
                    <span className={`h-[6px] w-[6px] rounded-[3px] ${card.dot}`} />
                    <span
                      className={`font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] ${card.text}`}
                    >
                      {card.badge}
                    </span>
                  </span>
                </div>
                <p className="mt-[10px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-[22px] flex items-center gap-[12px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
            <Image
              src="/platform-ecosystem/icon-notice-amber.svg"
              alt=""
              width={18}
              height={18}
              className="h-[18px] w-[18px] shrink-0"
            />
            <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
              Live or Beta doesn’t mean available in every market. Availability
              is confirmed per platform and region.
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Photo strip" className="w-full overflow-hidden">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
          {PHOTO_STRIP.map((item) => (
            <figure
              key={item.eyebrow}
              className="relative h-[280px] w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 434px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
                }}
              />
              <figcaption className="absolute bottom-[16px] left-[20px] right-[20px] z-10">
                <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                  {item.eyebrow}
                </p>
                <p className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-white">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
