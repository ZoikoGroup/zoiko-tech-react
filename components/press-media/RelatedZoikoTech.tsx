"use client";

const RELATED_ITEMS = [
  {
    id: "newsroom",
    eyebrow: "COMPANY",
    title: "Newsroom",
    description: "Official announcements.",
    href: "/newsroom",
    image: "/prs/16.png",
    alt: "Printed world business newspapers stacked together",
  },
  {
    id: "company",
    eyebrow: "COMPANY",
    title: "Company",
    description: "Who we are.",
    href: "/company",
    image: "/prs/17.png",
    alt: "Modern dark-framed office corridor",
  },
  {
    id: "about-zoiko-tech",
    eyebrow: "COMPANY",
    title: "About Zoiko Tech",
    description: "Our story.",
    href: "/about",
    image: "/prs/18.png",
    alt: "Glass skyscrapers seen from below against a bright sky",
  },
  {
    id: "contact-us",
    eyebrow: "COMPANY",
    title: "Contact Us",
    description: "Reach the right team.",
    href: "/contact",
    image: "/prs/19.png",
    alt: "Colleagues high-fiving in an office meeting room",
  },
] as const;

export default function RelatedZoikoTech() {
  return (
    <section
      id="related-zoiko-tech"
      className="w-full bg-white py-16 text-[#072224] sm:py-20 lg:py-24"
      aria-label="More from Zoiko Tech"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
              RELATED
            </p>
            <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
              More from Zoiko Tech
            </h2>
          </div>
          <p className="text-[13px] text-[#5D7375] lg:pb-1">
            Official news and company information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {RELATED_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="group relative h-[210px] overflow-hidden rounded-[22px] bg-[#062022] shadow-[0_8px_24px_rgba(7,34,36,0.08)] sm:h-[225px]"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041315]/92 via-[#041315]/40 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#5EEAD4]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-1 text-[18px] font-bold leading-[1.2]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12px] text-[#C8DDDD]">
                  {item.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}