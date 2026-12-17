import Link from "next/link";

const SPECIALIST_ROUTES = [
  {
    href: "/cybersecurity-protection",
    icon: "/help-and-support/icon-spec-disclosure.svg",
    title: "Responsible Disclosure",
    description:
      "Report a security vulnerability. Don\u2019t send details through support.",
  },
  {
    href: "/privacy-policy",
    icon: "/help-and-support/icon-spec-privacy.svg",
    title: "Privacy rights",
    description: "Access, correction or deletion of your personal data.",
  },
  {
    href: "/terms-of-use",
    icon: "/help-and-support/icon-spec-legal.svg",
    title: "Legal",
    description: "Terms, policies and legal notices.",
  },
  {
    href: "/partner-portal",
    icon: "/help-and-support/icon-spec-partner.svg",
    title: "Partner Portal",
    description: "Approved partners: sign in to your partner workspace.",
  },
];

export default function SpecialistRoutesSection() {
  return (
    <section className="bg-[#03201F] py-[56px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#7FF0DD]">
          Specialist routes
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-white sm:text-[40px]">
          Some requests have their own path
        </h2>

        <p className="mt-2 max-w-[660px] font-poppins text-[16px] leading-[26px] text-[#A9C4C2]">
          These don&rsquo;t go through routine support &mdash; use the dedicated
          route so they reach the right team.
        </p>

        <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIALIST_ROUTES.map((route) => (
            <Link
              key={route.title}
              href={route.href}
              className="flex flex-col rounded-[18px] border border-[#7FF0DD]/[0.22] bg-white/[0.03] p-[22px] transition-colors hover:border-[#7FF0DD]/50 hover:bg-white/[0.06]"
            >
              <img
                src={route.icon}
                alt=""
                width={26}
                height={26}
                className="shrink-0"
              />
              <h3 className="mt-3 font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-white">
                {route.title}
              </h3>
              <p
                className="mt-2 font-poppins text-[14px] leading-[23.09px] text-[#C6D9D7]"
                style={{ color: "#C6D9D7" }}
              >
                {route.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-2.5 sm:items-center">
          <img
            src="/help-and-support/icon-emergency-info.svg"
            alt=""
            width={20}
            height={20}
            className="mt-0.5 shrink-0 sm:mt-0"
          />
          <p className="font-poppins text-[14px] leading-[23px] text-[#A9C4C2]">
            If someone is in immediate danger, contact your local emergency
            services &mdash; this page can&rsquo;t help in an emergency.
          </p>
        </div>
      </div>
    </section>
  );
}
