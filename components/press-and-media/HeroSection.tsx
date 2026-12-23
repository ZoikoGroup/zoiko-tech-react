import Link from "next/link";

const QUICK_ACTIONS = [
  {
    href: "#press-kit",
    icon: "/press-and-media/icon-qa-presskit.svg",
    title: "Press kit",
    subtitle: "Assets pending approval",
  },
  {
    href: "#interview-request",
    icon: "/press-and-media/icon-qa-interview.svg",
    title: "Request interview",
    subtitle: "Send a media request",
  },
  {
    href: "/company-newsroom",
    icon: "/press-and-media/icon-qa-releases.svg",
    title: "Official releases",
    subtitle: "In the Newsroom",
  },
  {
    href: "#brand-guidelines",
    icon: "/press-and-media/icon-qa-brand.svg",
    title: "Brand guidelines",
    subtitle: "Usage and permissions",
  },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#011A1C]">
      {/* Dark base + directional gradient + stage microphone texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(100deg, rgba(1, 26, 28, 0.97) 0%, rgba(1, 26, 28, 0.85) 50%, rgba(1, 26, 28, 0.55) 100%)",
        }}
      />
      <img
        src="/press-and-media/hero-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.22] mix-blend-lighten"
      />

      <div className="relative z-10 mx-auto max-w-[1376px] px-6 py-7 sm:px-10 lg:px-12 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-2">
              <img
                src="/press-and-media/icon-hero-company.svg"
                alt=""
                width={16}
                height={16}
              />
              <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F2C978]">
                Company
              </span>
            </div>

            <h1 className="mt-4 font-plus-jakarta text-[46px] font-bold leading-[1em] tracking-[-0.05em] sm:text-[62px] lg:text-[76px]">
              <span className="text-white">Press </span>
              <span className="text-[#2FE0C8]">&amp; Media</span>
            </h1>

            <p className="mt-[18px] max-w-[540px] font-poppins text-[17px] leading-[30px] text-[#C4D9D7] sm:text-[19px] sm:leading-[31.35px]">
              Official media resources for journalists and creators &mdash;
              company facts, brand guidance, press kit assets and a route to
              request an interview.
            </p>

            <div className="mt-[26px] flex flex-wrap gap-3">
              <a
                href="#interview-request"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] bg-[#2FE0C8] px-6 font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#52ead5]"
              >
                <span>Request an interview</span>
                <img
                  src="/press-and-media/icon-arrow-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                />
              </a>

              <a
                href="#press-kit"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-white/80 px-6 font-poppins text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/[0.06]"
              >
                Browse the press kit
              </a>
            </div>

            <div className="mt-[18px] flex items-start gap-2 sm:items-center">
              <img
                src="/press-and-media/icon-hero-info.svg"
                alt=""
                width={18}
                height={18}
                className="mt-0.5 shrink-0 sm:mt-0"
              />
              <p className="font-poppins text-[13px] leading-[21px] text-[#A9C4C2]">
                No response time is promised. Assets appear only once approved
                with usage rights.
              </p>
            </div>
          </div>

          {/* Right column: Press kit illustration */}
          <div className="flex justify-center">
            <img
              src="/press-and-media/hero-press-kit.svg"
              alt="Press kit folder showing pending logo, photography, and fact sheet assets"
              className="h-auto w-full max-w-[530px] lg:max-h-[430px] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Bottom Quick Actions Bar */}
      <div className="relative z-10 border-t border-[#7FF0DD]/15 bg-[#011A1C]/75">
        <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
          <ul className="grid grid-cols-1 divide-y divide-[#7FF0DD]/15 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {QUICK_ACTIONS.map((item) => (
              <li key={item.title}>
                <Link
                  href={item.href}
                  className="flex items-center gap-3.5 py-5 transition-colors hover:bg-white/[0.03] sm:px-4"
                >
                  <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#2FE0C8]">
                    <img
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-plus-jakarta text-[14.5px] font-bold leading-[1.3em] text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 font-poppins text-[13px] leading-[1.4em] text-[#C4D9D7]">
                      {item.subtitle}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
