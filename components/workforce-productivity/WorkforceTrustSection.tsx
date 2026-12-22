import Image from "next/image";
import Link from "next/link";

const TRUST_CARDS = [
  {
    title: "Human oversight",
    description: "Automation supports decisions; people make them.",
    icon: "/workforce-productivity/icon-trust-oversight.svg",
    href: "/responsible-ai",
  },
  {
    title: "Accessibility",
    description:
      "Workflows should work for everyone, including assistive technology users.",
    icon: "/workforce-productivity/icon-trust-accessibility.svg",
    href: null,
  },
  {
    title: "Security",
    description: "Access controls and security practices per product.",
    icon: "/workforce-productivity/icon-trust-security.svg",
    href: "/security",
  },
  {
    title: "Privacy & data minimization",
    description:
      "Collect only what’s needed; insights must not become surveillance.",
    icon: "/workforce-productivity/icon-trust-privacy.svg",
    href: null,
  },
];

export default function WorkforceTrustSection() {
  return (
    <section id="trust" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Governance &amp; trust
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              People-first by design
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Workforce tools touch people’s data and daily work. These principles shape
            the approach.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[20px] lg:grid-cols-2">
          <div
            className="relative h-[340px] w-full overflow-hidden rounded-[24px] lg:h-[536px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/workforce-productivity/trust-manager-review.webp"
              alt="Manager reviewing work with a colleague"
              fill
              sizes="(max-width: 1024px) 100vw, 678px"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[16px]">
            {TRUST_CARDS.map((card) => {
              const inner = (
                <>
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#FFF3DA]">
                    <Image
                      src={card.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px]"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-[family-name:var(--font-poppins)] text-[15.5px] font-bold leading-[25.58px] text-[#0B1F22]">
                      {card.title}
                    </h3>
                    <p className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[26.4px] text-[#51666A]">
                      {card.description}
                    </p>
                  </div>
                </>
              );

              if (card.href) {
                return (
                  <Link
                    key={card.title}
                    href={card.href}
                    className="flex min-h-[121px] items-start gap-[14px] rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-[18px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-colors hover:border-[#1E6E73]/50"
                  >
                    {inner}
                  </Link>
                );
              }

              return (
                <div
                  key={card.title}
                  className="flex min-h-[121px] items-start gap-[14px] rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-[18px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
                >
                  {inner}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

