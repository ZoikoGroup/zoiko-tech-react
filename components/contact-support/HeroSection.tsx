import Image from "next/image";
import Link from "next/link";

const quickRoutes = [
  {
    title: "Looking for articles?",
    subtitle: "Visit Help & Support",
    href: "/help-support",
    icon: "/contact-support/cs-hero-route-1.svg",
  },
  {
    title: "Checking a service issue?",
    subtitle: "View System Status",
    href: "/status",
    icon: "/contact-support/cs-hero-route-2.svg",
  },
] as const;

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#012226] lg:min-h-[658.89px]">
      {/* Background Photo + Gradient Scrim (#1809:5572) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/contact-support/cs-hero-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(0, 20, 21, 0.96) 0%, rgba(0, 20, 21, 0.86) 48%, rgba(0, 20, 21, 0.45) 100%)",
          }}
        />
      </div>

      {/* Main Content Container (#1809:5575) */}
      <div className="relative z-10 mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 pb-[96px] pt-[56px] lg:min-h-[638px] lg:grid-cols-[568px_568px] lg:pb-[90px] lg:pt-[68px]">
          {/* Left Copy Column (#1809:5590) */}
          <div className="flex flex-col items-start">
            <span className="inline-flex h-[30.4px] items-center rounded-full border-[0.8px] border-[#2FE0C8]/35 bg-[#2FE0C8]/[0.14] px-[14.8px] font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
              Support &amp; Portals
            </span>

            <h1 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[52px] font-bold leading-[1.0] tracking-[-0.05em] text-white sm:text-[68px] lg:text-[78px] lg:leading-[76.44px]">
              <span className="block">Contact</span>
              <span className="block text-[#2FE0C8]">Support</span>
            </h1>

            <p className="mt-[18px] max-w-[520px] font-[family-name:var(--font-poppins)] text-[17px] leading-[1.65] text-[#C4D9D7] sm:text-[19px] sm:leading-[31.35px]">
              Tell us what you need help with. Choose a topic and share the
              details needed to route your request.
            </p>

            {/* 2 Secondary Navigation Tiles (#1809:5603) */}
            <div className="grid w-full max-w-[520px] grid-cols-1 gap-[10px] pt-[26px] sm:grid-cols-2">
              {quickRoutes.map((route) => (
                <Link
                  key={route.title}
                  href={route.href}
                  className="flex items-center gap-3 rounded-[14px] border-[0.8px] border-[#7FF0DD]/25 bg-white/[0.07] px-4 py-[14px] transition hover:bg-white/[0.14]"
                >
                  <Image
                    src={route.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-white">
                      {route.title}
                    </p>
                    <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#A9C4C2]">
                      {route.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Primary CTA (#1809:5621) */}
            <div className="pt-6">
              <Link
                href="#support-form"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
              >
                <span>Start your request</span>
                <Image
                  src="/contact-support/cs-arrow-right-17-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right Diagram Graphic (#1809:5631) */}
          <div className="flex items-center justify-center">
            <Image
              src="/contact-support/cs-hero-diagram.svg"
              alt="Support request guidance bubbles"
              width={568}
              height={481}
              priority
              className="h-auto w-full max-w-[568px]"
            />
          </div>
        </div>
      </div>

      {/* Bottom Wave Divider (#1809:5656) */}
      <div
        className="pointer-events-none absolute -bottom-px left-0 right-0 z-10 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1536 60"
          preserveAspectRatio="none"
          className="block h-[44px] w-full sm:h-[60px]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 29.7799C273.067 10.2244 546.133 10.2244 819.2 29.7799C1092.27 49.3355 1365.33 49.3355 1638.4 29.7799V60H0V29.7799Z"
            fill="#F4FAF9"
          />
        </svg>
      </div>
    </section>
  );
}
