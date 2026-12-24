import Image from "next/image";
import Link from "next/link";

const HERO_PILLS = [
  { label: "SaaS platforms", icon: "/technology-saas-solutions/icon-pill-saas.svg" },
  {
    label: "Integration & modernization",
    icon: "/technology-saas-solutions/icon-pill-integration.svg",
  },
  {
    label: "Developer enablement",
    icon: "/technology-saas-solutions/icon-pill-developer.svg",
  },
  {
    label: "Cloud-aligned operations",
    icon: "/technology-saas-solutions/icon-pill-cloud.svg",
  },
  {
    label: "Intelligent automation",
    icon: "/technology-saas-solutions/icon-pill-automation.svg",
  },
];

export default function TechSaasHeroSection() {
  return (
    <section
      id="overview"
      className="relative w-full overflow-hidden border-b border-[#D5E8E6]"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage: [
          "url('/technology-saas-solutions/constellation-bg.webp')",
          "radial-gradient(circle at 89% 24%, rgba(0, 255, 211, 1) 0%, rgba(221, 244, 240, 0) 60%)",
          "linear-gradient(133deg, rgba(247, 252, 251, 0.19) 2%, rgba(36, 119, 128, 1) 99%)",
        ].join(", "),
        backgroundSize: "cover, cover, cover",
        backgroundPosition: "center, center, center",
        backgroundRepeat: "no-repeat, no-repeat, no-repeat",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid min-h-[640px] grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] xl:grid-cols-[774.66px_553.33px] xl:gap-[48px] xl:pb-[64px] xl:pt-[52px]">
          <div className="flex flex-col items-start">
            <p className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.22em] text-[#1E6E73]">
              Solutions · Technology &amp; SaaS
            </p>

            <h1 className="mt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[44px] font-extrabold leading-[1] tracking-[-0.05em] text-[#012226] sm:text-[60px] xl:text-[76px] xl:leading-[76px]">
              Technology &amp; SaaS{" "}
              <br />
              solutions
            </h1>

            <p className="mt-[18px] max-w-[640px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[1.65] text-[#2B3D40] xl:text-[20px] xl:leading-[33px]">
              Software and cloud-aligned solutions that help organizations modernize
              systems, connect tools and give teams dependable building blocks — evaluated
              against your requirements.
            </p>

            <div className="mt-[28px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="#discuss"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <span>Discuss your needs</span>
                <Image
                  src="/technology-saas-solutions/icon-arrow-white.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px]"
                />
              </Link>

              <Link
                href="#capabilities"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-[#1E6E73] bg-white px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#F4FCFB]"
              >
                Explore capabilities
              </Link>
            </div>

            <div className="mt-[26px] flex max-w-[660px] flex-wrap gap-x-[10px] gap-y-[8px]">
              {HERO_PILLS.map((pill) => (
                <div
                  key={pill.label}
                  className="inline-flex items-center gap-[8px] rounded-full border-[0.8px] border-[#D5E8E6] bg-white px-[14px] py-[8px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#0B1F22] shadow-[0_6px_16px_0_rgba(1,34,38,0.05)]"
                >
                  <Image
                    src={pill.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="h-[16px] w-[16px] shrink-0"
                  />
                  <span>{pill.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[553.33px] xl:h-[446.23px]">
            <div className="relative mx-auto w-full max-w-[653px] xl:absolute xl:left-[-88px] xl:top-0 xl:h-[447px] xl:w-[653px]">
              <Image
                src="/technology-saas-solutions/hero-workspace.svg"
                alt="Technology & SaaS workspace overview diagram"
                width={653}
                height={447}
                priority
                className="h-auto w-full xl:h-[447px] xl:w-[653px]"
              />
            </div>

            <figure className="relative z-10 mt-4 h-[130px] w-[160px] overflow-hidden rounded-[16px] border-[4.8px] border-white bg-[#012226] shadow-[0_20px_40px_0_rgba(1,34,38,0.2)] sm:mt-0 sm:absolute sm:bottom-[14px] sm:left-[-20px] xl:left-[-115.66px] xl:top-[259.11px] xl:h-[157px] xl:w-[192px]">
              <Image
                src="/technology-saas-solutions/hero-engineering-team.webp"
                alt="Engineering team at work"
                fill
                sizes="192px"
                priority
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
