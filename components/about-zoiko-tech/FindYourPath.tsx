import Image from "next/image";
import Link from "next/link";

const paths = [
  {
    eyebrow: "Enterprise",
    title: "Evaluate solutions",
    description: (
      <>
        See how Zoiko Tech’s
        <br className="hidden lg:block" /> domains fit your
        <br className="hidden lg:block" /> organization.
      </>
    ),
    cta: "Explore Solutions",
    href: "/industry-specific-solutions",
    image: "/about-zoiko-tech/path-enterprise.webp",
    icon: "/about-zoiko-tech/icon-path-enterprise.svg",
  },
  {
    eyebrow: "Developers",
    title: "Build and integrate",
    description: (
      <>
        Start from the technology
        <br className="hidden lg:block" /> strategy and developer
        <br className="hidden lg:block" /> platform.
      </>
    ),
    cta: "Developer Platform",
    href: "/developer-portal",
    image: "/about-zoiko-tech/path-developers.webp",
    icon: "/about-zoiko-tech/icon-path-developers.svg",
  },
  {
    eyebrow: "Partners",
    title: "Collaborate with us",
    description: (
      <>
        Learn how partnerships
        <br className="hidden lg:block" /> with Zoiko Tech work.
      </>
    ),
    cta: "Partners",
    href: "/partners",
    image: "/about-zoiko-tech/path-partners.webp",
    icon: "/about-zoiko-tech/icon-path-partners.svg",
  },
  {
    eyebrow: "Talent",
    title: "Build your career",
    description: (
      <>
        Explore roles across Zoiko
        <br className="hidden lg:block" /> Tech’s technology teams.
      </>
    ),
    cta: "Careers",
    href: "/careers",
    image: "/about-zoiko-tech/path-talent.webp",
    icon: "/about-zoiko-tech/icon-path-talent.svg",
  },
  {
    eyebrow: "Media & general",
    title: "Get in touch",
    description: (
      <>
        Find company news or
        <br className="hidden lg:block" /> reach the right team.
      </>
    ),
    cta: "Newsroom & Contact",
    href: "/contact-us",
    image: "/about-zoiko-tech/path-media.webp",
    icon: "/about-zoiko-tech/icon-path-media.svg",
  },
];

export default function FindYourPath() {
  return (
    <section
      id="find-your-path"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(230, 247, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[44px] px-6 lg:px-0">
        {/* Centered Header */}
        <div className="flex max-w-[760px] flex-col items-center gap-[12px] text-center">
          <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
            Find your path
          </span>

          <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            What brings you to Zoiko Tech?
          </h2>

          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[28px] text-[#51666A]">
            Choose the route that matches what you need.
          </p>
        </div>

        {/* 5 Path Cards */}
        <div className="grid w-full grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-5">
          {paths.map((item) => (
            <article
              key={item.eyebrow}
              className="flex flex-col overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white"
            >
              {/* Top photo + floating badge */}
              <div
                className="relative h-[150px] w-full shrink-0"
                style={{
                  background:
                    "linear-gradient(159deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <div className="absolute inset-0 overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 227px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>

                <div className="absolute left-[14px] top-[126px] z-10 flex h-[44px] w-[44px] items-center justify-center rounded-[12px] bg-[#1E6E73] shadow-[0px_10px_24px_0px_rgba(1,34,38,0.25)]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="shrink-0"
                  />
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between px-[18px] pb-[20px] pt-[30px]">
                <div className="flex flex-col gap-[5px]">
                  <span className="pb-[1px] font-poppins text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                    {item.eyebrow}
                  </span>
                  <h3 className="font-plus-jakarta text-[18px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                    {item.title}
                  </h3>
                  <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A] lg:tracking-[-0.01em]">
                    {item.description}
                  </p>
                </div>

                <div className="pt-[24px]">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-[5px] font-poppins text-[14.5px] font-semibold leading-[23.93px] text-[#1E6E73] transition-opacity hover:opacity-80"
                  >
                    <span>{item.cta}</span>
                    <Image
                      src="/about-zoiko-tech/icon-arrow-right-sm.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
