import Image from "next/image";
import Link from "next/link";

const CONTACT_CARDS = [
  {
    eyebrow: "Buying from Zoiko Tech?",
    title: "Contract with Zoiko Tech",
    cta: "Explore solutions →",
    href: "/solutions",
    image: "/zoiko-group/contact-contract.webp",
  },
  {
    eyebrow: "Partnering?",
    title: "Partner With ZoikoTech",
    cta: "Explore partnerships →",
    href: "/partner-with-zoikotech",
    image: "/zoiko-group/contact-partner.webp",
  },
  {
    eyebrow: "Looking for work?",
    title: "Zoiko Tech careers",
    cta: "Explore careers →",
    href: "/careers",
    image: "/zoiko-group/contact-careers.webp",
  },
  {
    eyebrow: "An existing customer?",
    title: "Zoiko Tech support",
    cta: "Go to Help & Support →",
    href: "/help-support",
    image: "/zoiko-group/contact-support.webp",
  },
  {
    eyebrow: "About another group business?",
    title: "Zoiko Group",
    cta: "Visit Zoiko Group →",
    href: "https://zoikogroup.com",
    external: true,
    image: "/zoiko-group/contact-group.webp",
  },
  {
    eyebrow: "Something else?",
    title: "Contact us",
    cta: "Go to Contact Us →",
    href: "/contact-support",
    image: "/zoiko-group/mission-values.webp",
  },
];

export function ZoikoGroupContractingSection() {
  return (
    <section
      id="contracting"
      className="w-full py-20 lg:py-[96px]"
      style={{
        background: "linear-gradient(180deg, #F4FCFB 0%, #E9F8F5 100%)",
      }}
    >
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        {/* Header Row */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Choose the right entity
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0B1F22] sm:text-[42px]">
              Who should I contact?
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A] lg:pb-1">
            Helping you reach the right business for contracting, partnerships,
            careers or support.
          </p>
        </div>

        {/* 3x2 Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[44px] lg:grid-cols-3">
          {CONTACT_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              {...(card.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="group relative h-[240px] overflow-hidden rounded-[22px] bg-[#012226]"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 448px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.15) 10%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-[22px]">
                <p className="font-[family-name:var(--font-poppins)] text-[12px] font-medium text-[#F2C978]">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[1.2] tracking-[-0.015em] text-white">
                  {card.title}
                </h3>
                <p className="mt-2 font-[family-name:var(--font-poppins)] text-[14px] font-semibold text-[#2FE0C8] transition-transform group-hover:translate-x-0.5">
                  {card.cta}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
