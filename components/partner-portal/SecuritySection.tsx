import Link from "next/link";

const SECURITY_ITEMS = [
  {
    icon: "/partner-portal/icon-sec-strong.svg",
    title: "Strong sign-in",
    description:
      "Multi-factor authentication, with phishing-resistant options where available.",
  },
  {
    icon: "/partner-portal/icon-sec-stepup.svg",
    title: "Step-up for sensitive actions",
    description: "Some changes ask you to verify again.",
  },
  {
    icon: "/partner-portal/icon-sec-timeout.svg",
    title: "Session timeouts",
    description:
      "You\u2019re signed out after inactivity. Sign out on shared devices.",
  },
  {
    icon: "/partner-portal/icon-sec-private.svg",
    title: "Private by design",
    description:
      "Portal content isn\u2019t public, searchable or shared outside your organization.",
  },
];

export default function SecuritySection() {
  return (
    <section
      id="security-tips"
      className="scroll-mt-24 bg-[#03201F] py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#7FF0DD]">
          Security
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-white sm:text-[40px]">
          Keeping your partner account safe
        </h2>

        <p className="mt-2 max-w-[680px] font-poppins text-[16px] leading-[26px] text-[#A9C4C2]">
          Private portal content belongs to your organization. Here&rsquo;s how
          it stays that way.
        </p>

        <div className="mt-8 grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          {/* Left security features list */}
          <ul className="divide-y divide-[#7FF0DD]/[0.14]">
            {SECURITY_ITEMS.map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#2FE0C8]/[0.12]">
                  <img
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                  />
                </div>
                <div>
                  <h3 className="font-plus-jakarta text-[16px] font-bold leading-[1.35em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-poppins text-[14.5px] leading-[22px] text-[#A9C4C2]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* Right phishing warning card */}
          <div className="rounded-[22px] border border-[#F1C27D]/[0.45] bg-[#F1C27D]/[0.06] p-7">
            <div className="flex items-center gap-3">
              <img
                src="/partner-portal/icon-phishing-warning.svg"
                alt=""
                width={24}
                height={24}
                className="shrink-0"
              />
              <h3 className="font-plus-jakarta text-[22px] font-bold leading-[1.12em] tracking-[-0.025em] text-white">
                Watch out for phishing
              </h3>
            </div>

            <p className="mt-3 font-poppins text-[15px] leading-[24px] text-[#E8D9B5]">
              Zoiko Tech will never ask for your password or verification codes.
            </p>

            <ul className="mt-4 space-y-2.5 font-poppins text-[14.5px] leading-[22px] text-[#D8E9E7]">
              <li className="flex items-start gap-2.5">
                <span className="mt-[2px] text-[#E8D9B5]" aria-hidden="true">
                  &ndash;
                </span>
                <span>
                  Start from this page rather than links in unexpected emails.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-[2px] text-[#E8D9B5]" aria-hidden="true">
                  &ndash;
                </span>
                <span>Check the address bar before you sign in.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-[2px] text-[#E8D9B5]" aria-hidden="true">
                  &ndash;
                </span>
                <span>
                  Report suspected phishing through{" "}
                  <Link
                    href="/cybersecurity-protection"
                    className="text-[#7FF0DD] underline underline-offset-2 transition-colors hover:text-white"
                  >
                    Responsible Disclosure
                  </Link>
                  .
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
