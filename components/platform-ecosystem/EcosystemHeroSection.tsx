import Image from "next/image";
import Link from "next/link";

const HERO_CATEGORIES = [
  { label: "Infrastructure", icon: "/platform-ecosystem/icon-cat-infra.svg" },
  { label: "Financial Stack", icon: "/platform-ecosystem/icon-cat-finance.svg" },
  { label: "Operations", icon: "/platform-ecosystem/icon-cat-ops.svg" },
  { label: "Communications", icon: "/platform-ecosystem/icon-cat-comms.svg" },
  {
    label: "Commerce & Intelligence",
    icon: "/platform-ecosystem/icon-cat-commerce.svg",
  },
  { label: "Specialized", icon: "/platform-ecosystem/icon-cat-specialized.svg" },
];

export default function EcosystemHeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#000F11",
        backgroundImage:
          "radial-gradient(circle at 72% 45%, rgba(7, 62, 65, 1) 0%, rgba(7, 62, 65, 0) 62%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-[0.14]">
        <Image
          src="/platform-ecosystem/hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:pl-[98px] xl:pr-[80px]">
        <div className="grid grid-cols-1 items-center gap-8 pb-[50px] pt-[30px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] xl:grid-cols-[639.35px_706.64px] xl:gap-[30px]">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-[8px]">
              <Image
                src="/platform-ecosystem/icon-hero-eyebrow.svg"
                alt=""
                width={16}
                height={16}
                className="h-[16px] w-[16px]"
              />
              <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.2em] text-[#2FE0C8]">
                Technology
              </span>
            </div>

            <h1 className="mt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[48px] font-bold leading-[0.98] tracking-[-0.05em] text-white sm:text-[64px] xl:text-[78px] xl:leading-[76.44px]">
              Platform{" "}
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 224, 200, 1) 0%, rgba(127, 240, 221, 1) 60%, rgba(242, 201, 120, 1) 100%)",
                }}
              >
                Ecosystem
              </span>
            </h1>

            <p className="mt-[18px] max-w-[540px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[1.65] text-[#C4D9D7] xl:text-[19px] xl:leading-[31.35px]">
              Explore the Zoiko platform suite — what each platform is for, how
              they’re organized, and how the ecosystem is designed to fit
              together.
            </p>

            <div className="mt-[26px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="#catalog"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5cebd6]"
              >
                <span>Explore platforms</span>
                <Image
                  src="/platform-ecosystem/icon-arrow-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px]"
                />
              </Link>

              <Link
                href="#discuss"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Talk to an expert
              </Link>
            </div>

            <div className="mt-[28px] flex flex-wrap items-start gap-[28px]">
              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[34px] font-extrabold leading-none text-white">
                  12
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[26.4px] text-[#8FB0AD]">
                  Platforms listed
                </p>
              </div>

              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[34px] font-extrabold leading-none text-white">
                  6
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[26.4px] text-[#8FB0AD]">
                  Categories (provisional)
                </p>
              </div>

              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[34px] font-extrabold leading-none text-white">
                  5
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[26.4px] text-[#8FB0AD]">
                  Conceptual layers
                </p>
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[706.64px]">
            <Image
              src="/platform-ecosystem/hero-orbit.svg"
              alt="Illustrative Zoiko Platform Ecosystem diagram"
              width={707}
              height={660}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>

      <nav
        aria-label="Categories"
        className="relative z-10 w-full border-t-[0.8px] border-[#2FE0C8]/15 bg-[#000F11]/70"
      >
        <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
            {HERO_CATEGORIES.map((cat, idx) => (
              <li
                key={cat.label}
                className={
                  idx < HERO_CATEGORIES.length - 1
                    ? "lg:border-r-[0.8px] lg:border-[#2FE0C8]/10"
                    : ""
                }
              >
                <Link
                  href="#catalog"
                  className="flex h-[80.28px] flex-col items-start justify-center gap-[6px] px-[14px] py-[16px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#C4D9D7] transition-colors hover:bg-white/[0.03] hover:text-white"
                >
                  <Image
                    src={cat.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-[20px] w-[20px] shrink-0"
                  />
                  <span className="truncate">{cat.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </section>
  );
}
