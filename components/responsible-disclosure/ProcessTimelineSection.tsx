import Image from "next/image";
import Link from "next/link";

const stages = [
  {
    title: "Receipt",
    description: "Acknowledged if the channel issues one.",
    badge: "If supported",
    icon: "/responsible-disclosure/rd-step-icon-1.svg",
  },
  {
    title: "Triage",
    description: "Security assesses validity and severity.",
    badge: "Conditional",
    icon: "/responsible-disclosure/rd-step-icon-2.svg",
  },
  {
    title: "Clarification",
    description: "We may ask follow-up questions.",
    badge: "If needed",
    icon: "/responsible-disclosure/rd-step-icon-3.svg",
  },
  {
    title: "Remediation",
    description: "Valid issues are prioritized for a fix.",
    badge: "Conditional",
    icon: "/responsible-disclosure/rd-step-icon-4.svg",
  },
  {
    title: "Coordination",
    description: "Disclosure timing agreed where appropriate.",
    badge: "Conditional",
    icon: "/responsible-disclosure/rd-step-icon-5.svg",
  },
] as const;

const commitments = [
  "No bug bounty or reward is offered",
  "No legal safe harbor is stated",
  "No response SLA is promised",
] as const;

const bottomDestinations = [
  {
    eyebrow: "TRUST & SECURITY · 01",
    title: "Security",
    description: "Security program and product security information.",
    cta: "Go to Security",
    href: "/security",
    image: "/responsible-disclosure/rd-nav-security.webp",
    current: false,
  },
  {
    eyebrow: "TRUST & SECURITY · 02",
    title: "Responsible AI",
    description: "AI governance, oversight and transparency.",
    cta: "Go to Responsible AI",
    href: "/responsible-ai",
    image: "/responsible-disclosure/rd-nav-rai.webp",
    current: false,
  },
  {
    eyebrow: "TRUST & SECURITY · 03",
    title: "Responsible Disclosure",
    description: "Report suspected security vulnerabilities.",
    cta: "You are here",
    href: null,
    image: "/responsible-disclosure/rd-nav-disclosure.webp",
    current: true,
  },
  {
    eyebrow: "OPERATIONS",
    title: "System Status",
    description: "Live service health and incidents.",
    cta: "Go to System Status",
    href: "/status",
    image: "/responsible-disclosure/rd-nav-status.webp",
    current: false,
  },
] as const;

export function ProcessTimelineSection() {
  return (
    <section id="what-happens-next" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1774:15591) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              What happens next
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              After you report
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Conditional stages. No acknowledgement or remediation timeframes are
            promised.
          </p>
        </div>

        {/* 5-Stage Horizontal Process Stepper (#1774:15600) */}
        <div className="relative mt-[44px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
          <div
            className="pointer-events-none absolute left-[94px] right-[94px] top-[34px] hidden h-[2px] bg-[#D5E8E6] opacity-50 lg:block"
            aria-hidden="true"
          />

          {stages.map((stage) => (
            <div
              key={stage.title}
              className="relative z-10 flex flex-col items-center px-[10px] text-center"
            >
              <div className="grid h-[68px] w-[68px] place-items-center rounded-full border-[1.6px] border-[#A8DDD6] bg-white">
                <Image
                  src={stage.icon}
                  alt=""
                  width={28}
                  height={28}
                  aria-hidden="true"
                />
              </div>

              <h3 className="pt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#0B1F22]">
                {stage.title}
              </h3>

              <p className="max-w-[215px] pt-1 font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#51666A]">
                {stage.description}
              </p>

              <div className="pt-[10px]">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                    {stage.badge}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Disclaimer Cards (#1774:15683) */}
        <div className="grid grid-cols-1 gap-4 pt-10 md:grid-cols-3">
          {commitments.map((text) => (
            <div
              key={text}
              className="flex items-center gap-3 rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-[18px]"
            >
              <Image
                src="/responsible-disclosure/rd-policy-no.svg"
                alt=""
                width={20}
                height={20}
                className="shrink-0"
                aria-hidden="true"
              />
              <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                {text}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom 4 Trust & Security Navigation Cards (#1774:15700) */}
        <div className="pt-[56px]">
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {bottomDestinations.map((dest) => {
              const cardContent = (
                <>
                  <div
                    className="relative h-[140px] w-full overflow-hidden"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={dest.image}
                      alt={dest.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 281px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(1, 34, 38, 0.05) 0%, rgba(1, 34, 38, 0.55) 100%)",
                      }}
                    />
                  </div>

                  <div className="flex flex-1 flex-col gap-[6px] p-5">
                    <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
                      {dest.eyebrow}
                    </p>
                    <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]">
                      {dest.title}
                    </h3>
                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                      {dest.description}
                    </p>
                    <div className="mt-auto flex items-center gap-[6px] pt-2">
                      <span className="font-[family-name:var(--font-poppins)] text-[14.5px] font-semibold leading-[23.92px] text-[#1E6E73]">
                        {dest.cta}
                      </span>
                      {!dest.current && (
                        <Image
                          src="/responsible-disclosure/rd-arrow-right-16.svg"
                          alt=""
                          width={16}
                          height={16}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>
                </>
              );

              if (dest.current || !dest.href) {
                return (
                  <div
                    key={dest.title}
                    className="flex min-h-[316px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-[#EEFAF8]"
                  >
                    {cardContent}
                  </div>
                );
              }

              return (
                <Link
                  key={dest.title}
                  href={dest.href}
                  className="group flex min-h-[316px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white transition hover:border-[#A8DDD6]"
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
