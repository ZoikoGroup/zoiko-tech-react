import Link from "next/link";

const HERO_BULLETS = [
  {
    icon: "/partner-portal/icon-hero-1.svg",
    text: "Access is by invitation from an approved partner organization",
  },
  {
    icon: "/partner-portal/icon-hero-2.svg",
    text: "Strong sign-in, with extra checks for sensitive actions",
  },
  {
    icon: "/partner-portal/icon-hero-3.svg",
    text: "You only see the areas your organization is entitled to",
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 82% 40%, rgba(47, 224, 200, 0.16) 0%, rgba(47, 224, 200, 0) 62%), linear-gradient(170deg, rgba(1, 24, 27, 1) 0%, rgba(1, 42, 44, 1) 65%, rgba(3, 48, 47, 1) 100%)",
      }}
    >
      <img
        src="/partner-portal/hero-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 py-16 sm:px-8 lg:py-[80px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-14">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-2">
              <img
                src="/partner-portal/icon-support-portals.svg"
                alt=""
                width={15}
                height={15}
                className="shrink-0"
              />
              <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#7FF0DD]">
                Support &amp; Portals
              </span>
            </div>

            <h1 className="mt-3 font-plus-jakarta text-[44px] font-bold leading-[1em] tracking-[-0.035em] text-white sm:text-[60px] lg:text-[76px]">
              Partner Portal
            </h1>

            <p className="mt-2 font-plus-jakarta text-[22px] font-bold leading-[1.65em] text-[#7FF0DD] sm:text-[26px]">
              Approved partner access.
            </p>

            <p className="mt-2 max-w-[560px] font-poppins text-[17px] leading-[28.05px] text-[#CFE3E0]">
              The secure workspace for organizations that already have an
              approved partnership with Zoiko Tech &mdash; and for the people
              they invite.
            </p>

            <ul className="mt-6 space-y-[10px]">
              {HERO_BULLETS.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <img
                    src={item.icon}
                    alt=""
                    width={18}
                    height={20}
                    className="mt-0.5 shrink-0"
                  />
                  <span className="font-poppins text-[15px] leading-[25px] text-[#B8D3D0]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right sign-in card */}
          <div className="relative rounded-[28px] border border-[#7FF0DD]/[0.28] bg-white/[0.06] p-7 shadow-[0_40px_80px_0_rgba(0,0,0,0.35)] backdrop-blur-[10px] sm:p-[34px]">
            <div className="absolute right-[27px] top-[27px] flex h-[54px] w-[54px] items-center justify-center rounded-[16px] bg-[#2FE0C8]/[0.14]">
              <img
                src="/partner-portal/icon-signin-badge.svg"
                alt=""
                width={26}
                height={26}
              />
            </div>

            <h2 className="pr-16 font-plus-jakarta text-[28px] font-bold leading-[1.12em] tracking-[-0.025em] text-white">
              Sign in
            </h2>

            <p className="mt-3 max-w-[340px] font-poppins text-[15px] leading-[24px] text-[#B8D3D0]">
              You&rsquo;ll continue to Zoiko Tech&rsquo;s approved sign-in page
              to verify your identity.
            </p>

            <Link
              href="/customer-login"
              className="mt-6 flex h-[56px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-[#2FE0C8] px-6 font-poppins text-[16px] font-semibold text-[#001415] transition-colors hover:bg-[#52ead5]"
            >
              <span>Continue to sign in</span>
              <img
                src="/partner-portal/icon-arrow-right.svg"
                alt=""
                width={17}
                height={17}
              />
            </Link>

            <div className="mt-4 flex flex-wrap items-center gap-5">
              <a
                href="#access-help"
                className="font-poppins text-[14px] text-[#7FF0DD] transition-colors hover:underline"
              >
                Trouble signing in?
              </a>
              <a
                href="#security-tips"
                className="font-poppins text-[14px] text-[#7FF0DD] transition-colors hover:underline"
              >
                Security tips
              </a>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#7FF0DD]/20" />
              <span className="font-poppins text-[12px] uppercase tracking-[0.14em] text-[#7FA9A5]">
                Not yet a partner?
              </span>
              <span className="h-px flex-1 bg-[#7FF0DD]/20" />
            </div>

            <Link
              href="/supplier"
              className="mt-4 flex items-start gap-3.5 rounded-[16px] bg-white/[0.05] p-4 transition-colors hover:bg-white/[0.09]"
            >
              <img
                src="/partner-portal/icon-partner-handshake.svg"
                alt=""
                width={22}
                height={20}
                className="mt-1 shrink-0"
              />
              <div>
                <p className="font-poppins text-[16px] font-bold leading-[1.65em] text-white">
                  Partner with Zoiko Tech
                </p>
                <p className="mt-0.5 font-poppins text-[13.5px] leading-[21px] text-[#A9C4C2]">
                  Explore partnership paths and express interest. This portal
                  is for approved partners only.
                </p>
              </div>
            </Link>

            <div className="mt-5 flex items-start gap-2.5">
              <img
                src="/partner-portal/icon-signin-shield.svg"
                alt=""
                width={16}
                height={20}
                className="mt-0.5 shrink-0"
              />
              <p className="font-poppins text-[13.5px] leading-[21px] text-[#A9C4C2]">
                Zoiko Tech will never ask you to share your password or
                verification codes &mdash; by email, phone or chat.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
