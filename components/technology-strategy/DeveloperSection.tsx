import Link from "next/link";

const DEV_RESOURCES = [
  {
    title: "Documentation",
    subtitle: "Guides and references",
    icon: "/technology-strategy/icon-dev-docs.svg",
    href: "/documentation",
  },
  {
    title: "APIs",
    subtitle: "Where publicly supported",
    icon: "/technology-strategy/icon-dev-apis.svg",
    href: "/developer-portal",
  },
  {
    title: "SDKs",
    subtitle: "Where publicly supported",
    icon: "/technology-strategy/icon-dev-sdks.svg",
    href: "/developer-resources",
  },
  {
    title: "Integrations",
    subtitle: "Connecting systems",
    icon: "/technology-strategy/icon-foundation-interop.svg",
    href: "/developer-integration",
  },
  {
    title: "System Status",
    subtitle: "Service health",
    icon: "/technology-strategy/icon-dev-status.svg",
    href: "/status",
  },
];

export default function DeveloperSection() {
  return (
    <section
      id="developers"
      className="relative w-full overflow-hidden bg-[#063235] py-[50px] scroll-mt-[150px]"
    >
      <img
        src="/technology-strategy/dev-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.10fr)] lg:gap-[48px]">
          {/* Left column */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex flex-col gap-[12px]">
              <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#A9C4C2]">
                Developer extensibility
              </p>
              <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47px]">
                Build on Zoiko technology
              </h2>
              <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#A9C4C2] lg:whitespace-nowrap">
                Developer resources are listed on the Developer Platform with
                <br className="hidden lg:block" /> their current availability.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[12px] pt-[8px] sm:grid-cols-2">
              {DEV_RESOURCES.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="flex min-h-[76.88px] items-center gap-[14px] rounded-[16px] border border-[#7FF0DD]/[0.22] bg-white/[0.04] p-[16px] transition-colors hover:border-[#2FE0C8]/50 hover:bg-white/[0.07]"
                >
                  <img
                    src={item.icon}
                    alt=""
                    width={24}
                    height={24}
                    className="shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-poppins text-[13px] font-semibold leading-[1.65] text-[#8FB0AD]">
                      {item.title}
                    </span>
                    <span className="font-poppins text-[13px] font-normal leading-[1.65] text-[#8FB0AD]">
                      {item.subtitle}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <div className="flex items-start gap-[8px] pt-[2px]">
              <img
                src="/technology-strategy/icon-dev-info.svg"
                alt=""
                width={16}
                height={20}
                className="mt-[2px] shrink-0"
              />
              <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#8FB0AD]">
                Sandbox and API access are only offered where live — check the
                <br className="hidden lg:block" /> Developer Platform for current
                availability.
              </p>
            </div>
          </div>

          {/* Right illustrative code panel */}
          <div className="overflow-hidden rounded-[22px] border border-[#7FF0DD]/25 bg-[#031B1C] shadow-[0px_30px_60px_0px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between bg-[#062628] px-[16px] py-[12px]">
              <div className="flex items-center gap-[6px]">
                <span className="h-[9px] w-[9px] rounded-full bg-[#E2786A]" />
                <span className="h-[9px] w-[9px] rounded-full bg-[#E2A83A]" />
                <span className="h-[9px] w-[9px] rounded-full bg-[#2FE0C8]" />
              </div>
              <span className="font-poppins text-[12px] font-medium text-[#8FB0AD]">
                example — illustrative only
              </span>
            </div>

            <pre className="overflow-x-auto px-[22px] py-[20px] font-inter text-[13.5px] font-medium leading-[1.8]">
              <code>
                <span className="block text-[#5E7E7C]">
                  {"// Explore what’s available on the Developer Platform"}
                </span>
                <span className="block">
                  <span className="text-[#2FE0C8]">const</span>
                  <span className="text-[#A9C4C2]">{" layer = "}</span>
                  <span className="text-[#F2C978]">
                    &quot;developer-platform&quot;
                  </span>
                  <span className="text-[#A9C4C2]">;</span>
                </span>
                <span className="block">
                  <span className="text-[#2FE0C8]">const</span>
                  <span className="text-[#A9C4C2]">{" maturity = ["}</span>
                  <span className="text-[#F2C978]">&quot;GA&quot;</span>
                  <span className="text-[#A9C4C2]">{", "}</span>
                  <span className="text-[#F2C978]">&quot;Controlled&quot;</span>
                  <span className="text-[#A9C4C2]">{", "}</span>
                  <span className="text-[#F2C978]">&quot;Preview&quot;</span>
                  <span className="text-[#A9C4C2]">];</span>
                </span>
                <span className="block h-[20px]" aria-hidden="true" />
                <span className="block text-[#5E7E7C]">
                  {"// Use only capabilities marked as available"}
                </span>
                <span className="block">
                  <span className="text-[#2FE0C8]">if</span>
                  <span className="text-[#A9C4C2]">
                    {" (capability.maturity === "}
                  </span>
                  <span className="text-[#F2C978]">&quot;GA&quot;</span>
                  <span className="text-[#A9C4C2]">) {"{"}</span>
                </span>
                <span className="block text-[#A9C4C2]">
                  {"  build(capability);"}
                </span>
                <span className="block text-[#A9C4C2]">{"}"}</span>
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
