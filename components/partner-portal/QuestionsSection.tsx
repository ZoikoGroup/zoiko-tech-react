import Link from "next/link";

const QUICK_LINKS = [
  {
    href: "/global-support",
    icon: "/partner-portal/icon-link-help.svg",
    title: "Help & Support",
    subtitle: "Find the right help route",
  },
  {
    href: "/company-contact-us",
    icon: "/partner-portal/icon-link-contact.svg",
    title: "Contact Support",
    subtitle: "Send a support request",
  },
  {
    href: "/status-dashboard",
    icon: "/partner-portal/icon-link-status.svg",
    title: "System Status",
    subtitle: "Check service health",
  },
];

export default function QuestionsSection() {
  return (
    <section className="bg-[#EEFAF8] py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          Quick answers
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          Partner Portal questions
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              Who can use the Partner Portal?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[22px] text-[#51666A]">
              People invited by an organization that has an approved partnership
              with Zoiko Tech.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              How do I become a partner?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[22px] text-[#51666A]">
              Start on{" "}
              <Link
                href="/supplier"
                className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
              >
                Partners
              </Link>
              . The portal doesn&rsquo;t handle applications.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              Why can&rsquo;t I see a section?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[22px] text-[#51666A]">
              Sections depend on your organization&rsquo;s entitlements and your
              role. Ask your partner administrator.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              Is my organization&rsquo;s content private?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[22px] text-[#51666A]">
              Yes. Portal content is private to your organization and isn&rsquo;t
              publicly indexed.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-6 grid max-w-[820px] grid-cols-1 gap-3.5 sm:grid-cols-3">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="flex items-center gap-3.5 rounded-[18px] border border-[#D5E8E6] bg-white p-5 transition-all hover:border-[#1E6E73]/50 hover:shadow-[0_10px_24px_0_rgba(1,34,38,0.06)]"
            >
              <div className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[13px] border border-[#D5E8E6] bg-[#EEFAF8]">
                <img
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                />
              </div>
              <div className="min-w-0">
                <p className="font-plus-jakarta text-[15px] font-bold leading-[1.25em] text-[#012226]">
                  {item.title}
                </p>
                <p className="mt-0.5 font-poppins text-[13px] leading-[1.4em] text-[#51666A]">
                  {item.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
