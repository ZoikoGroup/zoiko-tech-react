import Image from "next/image";
import Link from "next/link";

const PRESS_CARDS = [
  {
    title: "Press & Media",
    description: "Press kit, brand guidelines and interview requests.",
    cta: "Go to Press & Media →",
    href: "#press-resources",
    image: "/newsroom/press-media.webp",
    icon: "/newsroom/icon-press-media.svg",
  },
  {
    title: "Media contact",
    description: "Reach the team through the approved contact page.",
    cta: "Go to Contact Us →",
    href: "/contact-support",
    image: "/newsroom/press-contact.webp",
    icon: "/newsroom/icon-press-contact.svg",
  },
  {
    title: "Brand resources",
    description: "Logo and usage guidance as it’s approved.",
    cta: "See brand guidelines →",
    href: "#updates",
    image: "/newsroom/press-brand.webp",
    icon: "/newsroom/icon-press-brand.svg",
  },
];

export default function NewsroomPressResourcesSection() {
  return (
    <section id="press-resources" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Press resources
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              For journalists and media
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Approved media resources and contact routes live on their own pages.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[18px] md:grid-cols-3">
          {PRESS_CARDS.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group relative flex h-[250px] flex-col justify-end overflow-hidden rounded-[8px] bg-[#012226]"
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 768px) 100vw, 447px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />

              <div className="relative z-10 p-[22px]">
                <div className="flex h-[44px] w-[44px] items-center justify-center rounded-[10px] bg-[#2FE0C8]">
                  <Image
                    src={card.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-[20px] w-[20px]"
                  />
                </div>

                <h3 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                  {card.title}
                </h3>

                <p className="mt-[4px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                  {card.description}
                </p>

                <span className="mt-[10px] inline-block font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#2FE0C8] group-hover:underline">
                  {card.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
