const MATURITY_LEVELS = [
  {
    title: "Generally Available",
    badge: "GA",
    icon: "/technology-strategy/icon-maturity-ga.svg",
    description: (
      <>
        Released for production use
        <br className="hidden lg:block" /> under published terms.
      </>
    ),
  },
  {
    title: "Controlled Availability",
    badge: "CA",
    icon: "/technology-strategy/icon-maturity-ca.svg",
    description: (
      <>
        Live for selected customers or
        <br className="hidden lg:block" /> regions, with defined limits.
      </>
    ),
  },
  {
    title: "Preview",
    badge: "PREVIEW",
    icon: "/technology-strategy/icon-maturity-preview.svg",
    description: (
      <>
        Available to try; features and
        <br className="hidden lg:block" /> terms may change.
      </>
    ),
  },
  {
    title: "Research",
    badge: "RESEARCH",
    icon: "/technology-strategy/icon-maturity-research.svg",
    description: (
      <>
        Exploratory work — not
        <br className="hidden lg:block" /> available for use.
      </>
    ),
  },
  {
    title: "Roadmap",
    badge: "ROADMAP",
    icon: "/technology-strategy/icon-maturity-roadmap.svg",
    description: (
      <>
        Planned direction, without a
        <br className="hidden lg:block" /> committed date.
      </>
    ),
  },
];

export default function MaturityModelSection() {
  return (
    <section
      id="maturity-model"
      className="w-full bg-white py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col items-center gap-[28px]">
        <div className="max-w-[760px] flex flex-col items-center gap-[12px] text-center">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Evidence &amp; maturity
          </p>
          <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            Know what’s live — and what’s planned
          </h2>
          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A]">
            Every capability carries one of five labels. Each label uses a shape
            and text, never colour
            <br className="hidden lg:block" /> alone.
          </p>
        </div>

        <div className="relative w-full grid grid-cols-1 gap-8 pt-[16px] sm:grid-cols-2 lg:grid-cols-5 lg:gap-[12px]">
          {/* Horizontal gradient progression line across desktop nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute left-[58.8px] right-[58.8px] top-[50px] h-[3px] rounded-[3px]"
            style={{
              background:
                "linear-gradient(90deg, rgba(30, 110, 115, 1) 0%, rgba(47, 224, 200, 1) 25%, rgba(159, 216, 208, 1) 50%, rgba(211, 184, 122, 1) 75%, rgba(185, 200, 214, 1) 100%)",
            }}
          />

          {MATURITY_LEVELS.map((item) => (
            <article
              key={item.badge}
              className="relative z-10 flex flex-col items-center gap-[6px] px-[6px] text-center"
            >
              <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center rounded-full border-2 border-[#D5E8E6] bg-white">
                <img
                  src={item.icon}
                  alt=""
                  width={30}
                  height={30}
                  className="shrink-0"
                />
              </div>

              <h3 className="pt-[10px] font-plus-jakarta text-[17px] font-bold text-[#0B1F22] whitespace-nowrap">
                {item.title}
              </h3>

              <span className="inline-flex items-center justify-center rounded-[6px] bg-[#DDF4F2] px-[8px] pt-[3px] pb-[4px] font-poppins text-[11px] font-semibold leading-none tracking-[0.1em] text-[#17585C]">
                {item.badge}
              </span>

              <p className="pt-[1px] font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A] lg:tracking-[-0.01em]">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="flex items-center justify-center gap-[8px] text-center">
          <img
            src="/technology-strategy/icon-info-muted.svg"
            alt=""
            width={17}
            height={20}
            className="shrink-0"
          />
          <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
            Roadmap items carry no implied dates. Research isn’t available for
            production use.
          </p>
        </div>
      </div>
    </section>
  );
}
