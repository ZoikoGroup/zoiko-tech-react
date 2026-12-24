import Image from "next/image";
import Link from "next/link";

const CATEGORIES = [
  { label: "Company updates", icon: "/newsroom/icon-nav-updates.svg" },
  { label: "Press releases", icon: "/newsroom/icon-nav-press.svg" },
  { label: "Statements", icon: "/newsroom/icon-nav-statements.svg" },
  { label: "Events", icon: "/newsroom/icon-nav-events.svg" },
  { label: "Official source only", icon: "/newsroom/icon-nav-official.svg" },
];

const QUICK_LINKS = [
  {
    label: "Press & Media resources",
    href: "#press-resources",
    icon: "/newsroom/icon-ql-press.svg",
  },
  {
    label: "Media contact",
    href: "/contact-support",
    icon: "/newsroom/icon-ql-contact.svg",
  },
  {
    label: "Get news updates",
    href: "#updates",
    icon: "/newsroom/icon-ql-updates.svg",
  },
];

export default function NewsroomHeroSection() {
  return (
    <section
      className="relative w-full border-b-[2.4px] border-[#1F2925]"
      style={{
        backgroundColor: "#FBFAF6",
        backgroundImage: "url('/newsroom/hero-bg.webp')",
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="pt-[10px]">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-[0.8px] border-[#1F2925] pb-[14px] pt-[22px]">
            <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[56px] font-extrabold leading-[0.9] tracking-[-0.06em] sm:text-[80px] xl:text-[104px] xl:leading-[93.6px]">
              <span className="text-[#012226]">News</span>
              <span className="text-[#1E6E73]">room</span>
            </h1>

            <div className="grid gap-[4px] text-left sm:text-right">
              <p className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#012226]">
                Official source
              </p>
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                Announcements and statements from Zoiko Tech
              </p>
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#51666A]">
                Latest publication: none yet
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-[28px] gap-y-2 border-b-[0.8px] border-[#1F2925] py-[10px]">
          {CATEGORIES.map((item) => (
            <div
              key={item.label}
              className="inline-flex items-center gap-[8px]"
            >
              <Image
                src={item.icon}
                alt=""
                width={14}
                height={14}
                className="h-[14px] w-[14px] shrink-0"
              />
              <span className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#012226]">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-8 pb-[56px] pt-[34px] lg:grid-cols-[minmax(0,1.66fr)_minmax(0,1fr)] xl:grid-cols-[835px_501px] xl:gap-[40px]">
          <article
            className="relative h-[380px] overflow-hidden rounded-[4px] sm:h-[440px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/newsroom/hero-featured.webp"
              alt="Newspapers and a laptop on a desk"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 835px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 30%, rgba(0, 20, 21, 0.9) 100%)",
              }}
            />

            <div className="absolute bottom-0 left-0 max-w-[640px] p-6 sm:p-[30px]">
              <span className="inline-flex items-center rounded-[4px] bg-[#F2C978] px-[9px] py-[5px] font-[family-name:var(--font-poppins)] text-[10.5px] font-bold uppercase leading-none tracking-[0.16em] text-[#012226]">
                NO FEATURED ANNOUNCEMENT
              </span>

              <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[36px] sm:leading-[41.4px]">
                Official Zoiko Tech news will be featured here
              </h2>

              <p className="mt-[8px] font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[16px] sm:leading-[26.4px]">
                A featured story appears only once it’s approved and published —
                with its category, date and a link to read it in full.
              </p>
            </div>
          </article>

          <aside className="flex flex-col gap-[18px] xl:grid xl:grid-rows-[136.60px_174.65px_50px]">
            <p className="border-b-[0.8px] border-[#D5E8E6] pb-[18px] font-[family-name:var(--font-poppins)] text-[17px] font-medium leading-[1.55] text-[#2B3D40] xl:text-[19px] xl:leading-[29.45px]">
              This is the official home for Zoiko Tech announcements, press
              releases and statements. Every article shows its publication date,
              and corrections are noted openly.
            </p>

            <div className="flex flex-col">
              <h3 className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Quick links
              </h3>
              <div className="mt-[10px] flex flex-col">
                {QUICK_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="flex h-[49.55px] items-center gap-[12px] border-b-[0.8px] border-[#D5E8E6] font-[family-name:var(--font-poppins)] text-[15px] font-semibold leading-[24.75px] text-[#0B1F22] transition-colors hover:text-[#1E6E73]"
                  >
                    <Image
                      src={link.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-[20px] w-[20px] shrink-0"
                    />
                    <span>{link.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex items-stretch">
              <Link
                href="#archive"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Browse the archive</span>
                <Image
                  src="/newsroom/icon-arrow-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px]"
                />
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
