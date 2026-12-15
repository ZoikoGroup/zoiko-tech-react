import Image from "next/image";
import Link from "next/link";

interface CompanyLink {
  icon: string;
  title: string;
  description: React.ReactNode;
  href?: string;
  external?: boolean;
  current?: boolean;
  tall?: boolean;
}

const companyLinks: CompanyLink[] = [
  {
    icon: "/about-zoiko-tech/icon-company-about.svg",
    title: "About Zoiko Tech",
    description: (
      <>
        Who we are and what
        <br className="hidden lg:block" /> we build
      </>
    ),
    current: true,
    tall: true,
  },
  {
    icon: "/about-zoiko-tech/icon-company-leadership.svg",
    title: "Leadership & Governance",
    description: (
      <>
        Who leads and oversees Zoiko
        <br className="hidden lg:block" /> Tech
      </>
    ),
    href: "/leadership-and-governance",
    tall: true,
  },
  {
    icon: "/about-zoiko-tech/icon-company-strategy.svg",
    title: "Technology Strategy",
    description: (
      <>
        Architecture and technology
        <br className="hidden lg:block" /> direction
      </>
    ),
    href: "/strategy",
    tall: true,
  },
  {
    icon: "/about-zoiko-tech/icon-company-global.svg",
    title: "Global Presence",
    description: "Locations and operating context",
    href: "/global-vision",
    tall: false,
  },
  {
    icon: "/about-zoiko-tech/icon-company-careers.svg",
    title: "Careers",
    description: "Roles and teams",
    href: "/careers",
    tall: false,
  },
  {
    icon: "/about-zoiko-tech/icon-company-partners.svg",
    title: "Partners",
    description: "Ways to work together",
    href: "/partners",
    tall: false,
  },
  {
    icon: "/about-zoiko-tech/icon-company-sustainability.svg",
    title: "Sustainability & Impact",
    description: (
      <>
        Environmental and social
        <br className="hidden lg:block" /> commitments
      </>
    ),
    href: "/sustainability",
    tall: true,
  },
  {
    icon: "/about-zoiko-tech/icon-company-newsroom.svg",
    title: "Newsroom",
    description: (
      <>
        Announcements and media
        <br className="hidden lg:block" /> resources
      </>
    ),
    href: "/media-center",
    tall: true,
  },
  {
    icon: "/about-zoiko-tech/icon-company-contact.svg",
    title: "Contact Us",
    description: "Reach the right team",
    href: "/contact-us",
    tall: true,
  },
  {
    icon: "/about-zoiko-tech/icon-company-group.svg",
    title: "Zoiko Group",
    description: "The wider group — external site",
    href: "https://zoikogroup.com",
    external: true,
    tall: false,
  },
];

export default function ExploreCompany() {
  return (
    <section id="explore-company" className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] px-6 sm:px-[32px]">
        <div className="flex max-w-[760px] flex-col gap-[12px]">
          <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
            Explore company
          </span>

          <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            More about Zoiko Tech
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[14px] md:grid-cols-2 lg:grid-cols-3">
          {companyLinks.map((item) => {
            const inner = (
              <>
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#012226]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-plus-jakarta text-[17px] font-bold text-[#51666A]">
                    {item.title}
                  </h3>
                  <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                    {item.description}
                  </p>
                </div>

                {item.current ? (
                  <span className="shrink-0 rounded-[6px] bg-white px-[8px] pb-[5px] pt-[4px] font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    You’re here
                  </span>
                ) : (
                  <Image
                    src={
                      item.external
                        ? "/about-zoiko-tech/icon-external-muted.svg"
                        : "/about-zoiko-tech/icon-chevron-right.svg"
                    }
                    alt=""
                    width={18}
                    height={20}
                    className="shrink-0"
                  />
                )}
              </>
            );

            const heightClass = item.tall
              ? "min-h-[108.53px]"
              : "min-h-[94px]";

            if (item.current) {
              return (
                <div
                  key={item.title}
                  aria-current="page"
                  className={`flex items-center gap-[16px] rounded-[18px] border border-[#A8DDD6] bg-[#DDF4F2] px-[22px] py-[20px] ${heightClass}`}
                >
                  {inner}
                </div>
              );
            }

            if (item.external && item.href) {
              return (
                <a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-[16px] rounded-[18px] border border-[#D5E8E6] bg-white px-[22px] py-[20px] transition-colors hover:border-[#1E6E73]/50 ${heightClass}`}
                >
                  {inner}
                </a>
              );
            }

            return (
              <Link
                key={item.title}
                href={item.href ?? "#"}
                className={`flex items-center gap-[16px] rounded-[18px] border border-[#D5E8E6] bg-white px-[22px] py-[20px] transition-colors hover:border-[#1E6E73]/50 ${heightClass}`}
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
