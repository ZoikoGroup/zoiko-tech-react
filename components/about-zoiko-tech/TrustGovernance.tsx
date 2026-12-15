import Image from "next/image";
import Link from "next/link";

const trustTopics = [
  {
    icon: "/about-zoiko-tech/icon-trust-security.svg",
    title: "Security",
    description: (
      <>
        How systems and data are
        <br className="hidden sm:block" /> protected
      </>
    ),
    href: "/security-identity-assurance",
  },
  {
    icon: "/about-zoiko-tech/icon-trust-privacy.svg",
    title: "Privacy",
    description: (
      <>
        How personal data is
        <br className="hidden sm:block" /> handled
      </>
    ),
    href: "/privacy-policy",
  },
  {
    icon: "/about-zoiko-tech/icon-trust-ai.svg",
    title: "Responsible AI",
    description: (
      <>
        How AI is designed and
        <br className="hidden sm:block" /> governed
      </>
    ),
    href: "/ai-governance-assurance",
  },
  {
    icon: "/about-zoiko-tech/icon-trust-compliance.svg",
    title: "Compliance",
    description: (
      <>
        Frameworks, scope and
        <br className="hidden sm:block" /> status
      </>
    ),
    href: "/compliance",
  },
];

const statusLegend = [
  {
    dotColor: "#1E6E73",
    label: "Evidenced",
    description: (
      <>
        Supported by
        <br className="hidden lg:block" /> documentation for a
        <br className="hidden lg:block" /> stated scope.
      </>
    ),
  },
  {
    dotColor: "#2FE0C8",
    label: "Aligned / designed to",
    description: (
      <>
        Built with a framework in
        <br className="hidden lg:block" /> mind — not a certification.
      </>
    ),
  },
  {
    dotColor: "#B9C8D6",
    label: "Roadmap / target",
    description: (
      <>
        Planned work, not current
        <br className="hidden lg:block" /> status.
      </>
    ),
  },
];

export default function TrustGovernance() {
  return (
    <section id="trust" className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-0">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-[48px]">
          {/* Left visual panel */}
          <div
            className="relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[24px] lg:h-[812.33px]"
            style={{
              background:
                "linear-gradient(148deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/about-zoiko-tech/trust-security-visual.webp"
              alt="Abstract digital security circuit visual"
              fill
              sizes="(min-width: 1024px) 518px, 100vw"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col gap-[1px] px-[24px] pb-[24px]">
              <p className="font-plus-jakarta text-[22px] font-bold text-white">
                Trust is shown, not claimed.
              </p>
              <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#C4D9D7]">
                Evidence for each topic lives in the Trust Center.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className="flex flex-col gap-[22px]">
            <div className="flex flex-col gap-[12px]">
              <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
                Trust &amp; governance
              </span>

              <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
                Intelligence is valuable only
                <br className="hidden sm:block" /> when it can be trusted
              </h2>

              <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A]">
                Find the current status, scope and documentation for each topic
                in the
                <br className="hidden lg:block" /> Trust Center.
              </p>
            </div>

            {/* 5 topic links */}
            <div className="grid grid-cols-1 gap-[14px] pt-[6px] sm:grid-cols-2">
              {trustTopics.map((topic) => (
                <Link
                  key={topic.title}
                  href={topic.href}
                  className="flex min-h-[104.53px] items-center gap-[14px] rounded-[16px] border border-[#D5E8E6] bg-white p-[18px] transition-colors hover:border-[#1E6E73]/50"
                >
                  <div className="flex h-[48px] w-[42px] shrink-0 items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                    <Image
                      src={topic.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-plus-jakarta text-[17px] font-bold text-[#51666A]">
                      {topic.title}
                    </h3>
                    <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                      {topic.description}
                    </p>
                  </div>

                  <Image
                    src="/about-zoiko-tech/icon-chevron-right.svg"
                    alt=""
                    width={18}
                    height={20}
                    className="shrink-0"
                  />
                </Link>
              ))}

              {/* Resilience wide card */}
              <Link
                href="/cybersecurity-resilience"
                className="flex min-h-[86px] items-center gap-[14px] rounded-[16px] border border-[#D5E8E6] bg-white p-[18px] transition-colors hover:border-[#1E6E73]/50 sm:col-span-2"
              >
                <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                  <Image
                    src="/about-zoiko-tech/icon-trust-resilience.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-plus-jakarta text-[17px] font-bold text-[#51666A]">
                    Resilience
                  </h3>
                  <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                    Availability, continuity and recovery
                  </p>
                </div>

                <Image
                  src="/about-zoiko-tech/icon-chevron-right.svg"
                  alt=""
                  width={18}
                  height={20}
                  className="shrink-0"
                />
              </Link>
            </div>

            {/* Trust status legend */}
            <div className="flex flex-col gap-[12px] rounded-[16px] border border-[#D5E8E6] bg-[#EEFAF8] px-[22px] py-[20px]">
              <h3 className="font-poppins text-[16px] font-semibold leading-[1.12] text-[#0B1F22]">
                How to read trust statuses in the Trust Center
              </h3>

              <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-3">
                {statusLegend.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-[3.27px]"
                  >
                    <div className="flex items-center gap-[6px]">
                      <span
                        className="h-[9px] w-[9px] shrink-0 rounded-[4.5px]"
                        style={{ backgroundColor: item.dotColor }}
                      />
                      <span className="font-poppins text-[12px] font-bold uppercase leading-[1.65] tracking-[0.06em] text-[#0B1F22]">
                        {item.label}
                      </span>
                    </div>
                    <p className="font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#51666A]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Visit Trust Center button */}
            <div className="pt-[2px]">
              <Link
                href="/trust-center"
                className="inline-flex items-center justify-center gap-[10px] rounded-[10px] border border-transparent bg-[#1E6E73] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
              >
                <Image
                  src="/about-zoiko-tech/icon-shield-btn.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="shrink-0"
                />
                <span>Visit the Trust Center</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
