import Image from "next/image";

const domainTabs = [
  {
    label: "Governance",
    href: "#pillar-governance",
    icon: "/security/sec-dom-gov.svg",
  },
  {
    label: "Identity & access",
    href: "#pillar-identity",
    icon: "/security/sec-dom-iam.svg",
  },
  {
    label: "Data protection",
    href: "#pillar-data",
    icon: "/security/sec-dom-data.svg",
  },
  {
    label: "Secure development",
    href: "#pillar-development",
    icon: "/security/sec-dom-dev.svg",
  },
  {
    label: "Monitoring & response",
    href: "#pillar-monitoring",
    icon: "/security/sec-dom-mon.svg",
  },
  {
    label: "Resilience",
    href: "#pillar-resilience",
    icon: "/security/sec-dom-res.svg",
  },
] as const;

export function HeroSection() {
  return (
    <section
      className="relative flex w-full flex-col justify-between overflow-hidden lg:min-h-[763px]"
      style={{
        backgroundColor: "#001214",
        backgroundImage:
          "radial-gradient(circle at 72% 50%, rgba(6, 73, 75, 1) 0%, rgba(6, 73, 75, 0) 65%)",
      }}
    >
      {/* Subtle Background Photo (#1731:11856, opacity 0.16) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ opacity: 0.16 }}
        aria-hidden="true"
      >
        <Image
          src="/security/sec-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Main Hero Container (#1731:11858) */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 pt-[32px] sm:px-8 lg:pt-[44px]">
        <div className="grid grid-cols-1 items-center gap-10 pb-[56px] pt-4 lg:grid-cols-[570px_570px] lg:gap-[36px] lg:pb-[70px] lg:pt-[36px]">
          {/* Left Copy Column (#1731:11873) */}
          <div className="flex flex-col items-start">
            <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
              TRUST &amp; SECURITY
            </span>

            <h1 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[52px] font-bold leading-none tracking-[-0.05em] text-white sm:text-[72px] lg:text-[84px] lg:leading-[84px]">
              Security
            </h1>

            <p className="mt-4 max-w-[520px] font-[family-name:var(--font-poppins)] text-[16px] leading-[1.65] text-[#C4D9D7] sm:text-[19px] sm:leading-[31.35px]">
              Learn about Zoiko Tech’s security approach, product security
              practices, and available assurance information.
            </p>

            {/* CTA Buttons (#1731:11883) */}
            <div className="flex flex-wrap items-center gap-3 pt-[28px]">
              <a
                href="#pillars"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#49ebd5]"
              >
                <span>Explore security practices</span>
                <img
                  src="/security/sec-icon-arrow-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px] shrink-0"
                />
              </a>
              <a
                href="#reporting"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Report a vulnerability
              </a>
            </div>

            {/* Disclaimer (#1731:11891) */}
            <div className="flex items-start gap-[10px] pt-5">
              <img
                src="/security/sec-icon-info-mint.svg"
                alt=""
                width={18}
                height={18}
                className="mt-[2px] h-[18px] w-[18px] shrink-0"
              />
              <p className="max-w-[492px] font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#A9C4C2]">
                Security information and coverage vary by product. Refer to each
                published record for its scope and review date.
              </p>
            </div>
          </div>

          {/* Right Concentric Security Diagram + Floating Photos (#1731:11902) */}
          <div className="relative mx-auto w-full max-w-[570px] lg:h-[570px]">
            <img
              src="/security/sec-hero-diagram.svg"
              alt="Concentric security domains: Governance, Identity & Access, Data Protection, Secure Development, Monitoring & Response, Resilience"
              width={570}
              height={570}
              className="h-auto w-full"
            />

            {/* Floating Monitor Card (#1731:11922) */}
            <figure
              className="hidden sm:block absolute -left-[30px] top-[165px] h-[186.54px] w-[154.72px] overflow-hidden rounded-[16px] border-[2.4px] border-white/85 shadow-[0_24px_50px_0_rgba(0,0,0,0.5)]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/security/sec-hero-monitor.webp"
                alt="Security operations center"
                fill
                sizes="155px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.9) 100%)",
                }}
              />
              <figcaption className="absolute bottom-2 left-[10px] z-10 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                MONITOR
              </figcaption>
            </figure>

            {/* Floating Build Card (#1731:11927) */}
            <figure
              className="hidden sm:block absolute bottom-[7px] right-[-18px] h-[159.89px] w-[132.62px] overflow-hidden rounded-[16px] border-[2.4px] border-white/85 shadow-[0_24px_50px_0_rgba(0,0,0,0.5)]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/security/sec-hero-build.webp"
                alt="Engineer reviewing code"
                fill
                sizes="133px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.9) 100%)",
                }}
              />
              <figcaption className="absolute bottom-2 left-[10px] z-10 font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white">
                BUILD
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* Bottom Security Domains Navigation Strip (#1731:11931) */}
      <nav
        aria-label="Security domains"
        className="relative z-10 w-full border-t-[0.8px] border-[#2FE0C8]/15 bg-[#001214]/70"
      >
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 px-6 sm:grid-cols-3 sm:px-8 lg:grid-cols-6">
          {domainTabs.map((tab, idx) => (
            <a
              key={tab.label}
              href={tab.href}
              className={`flex min-h-[83.45px] flex-col justify-center gap-[6px] px-[14px] py-[18px] transition-colors hover:bg-white/[0.04] ${
                idx < domainTabs.length - 1
                  ? "border-b-[0.8px] border-[#2FE0C8]/10 lg:border-b-0 lg:border-r-[0.8px]"
                  : ""
              }`}
            >
              <img
                src={tab.icon}
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <span className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#C4D9D7]">
                {tab.label}
              </span>
            </a>
          ))}
        </div>
      </nav>
    </section>
  );
}
