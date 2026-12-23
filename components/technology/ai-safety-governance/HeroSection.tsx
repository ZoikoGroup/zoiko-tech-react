const HERO_THUMBS = [
  {
    src: "/technology/ai-safety-governance/thumb-oversight.webp",
    label: "Oversight",
  },
  {
    src: "/technology/ai-safety-governance/thumb-evaluation.webp",
    label: "Evaluation",
  },
  {
    src: "/technology/ai-safety-governance/thumb-monitoring.webp",
    label: "Monitoring",
  },
];

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(120deg, rgba(0, 15, 17, 1) 0%, rgba(1, 30, 33, 1) 55%, rgba(5, 47, 51, 1) 100%)",
      }}
    >
      <img
        src="/technology/ai-safety-governance/hero-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.16] mix-blend-lighten"
      />

      <div className="relative z-10 mx-auto max-w-[1376px] px-6 py-8 sm:px-10 lg:px-12 lg:py-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          {/* Left column */}
          <div>
            <div className="inline-flex items-center gap-2">
              <img
                src="/technology/ai-safety-governance/icon-hero-tech.svg"
                alt=""
                width={16}
                height={16}
              />
              <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F2C978]">
                Technology
              </span>
            </div>

            <h1 className="mt-4 font-plus-jakarta text-[44px] font-bold leading-[1.02em] tracking-[-0.045em] sm:text-[60px] lg:text-[72px] lg:leading-[73.44px]">
              <span className="block text-white">AI Safety &amp;</span>
              <span
                className="block bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 224, 200, 1) 0%, rgba(242, 201, 120, 1) 100%)",
                }}
              >
                Governance
              </span>
            </h1>

            <p
              className="mt-[18px] max-w-[560px] font-poppins text-[18px] font-medium leading-[30px] text-[#C4D9D7] sm:text-[20px] sm:leading-[33px]"
              style={{ color: "#C4D9D7" }}
            >
              Govern AI use cases with accountable oversight and evidence.
            </p>

            <div className="mt-[26px] flex flex-wrap gap-3">
              <a
                href="#talk-to-us"
                className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-[10px] bg-[#2FE0C8] px-6 font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#52ead5]"
              >
                <span>Discuss AI governance</span>
                <img
                  src="/technology/ai-safety-governance/icon-arrow-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                />
              </a>

              <a
                href="#lifecycle"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-white/80 px-6 font-poppins text-[15px] font-semibold text-white transition-colors hover:border-white hover:bg-white/[0.06]"
              >
                Explore the lifecycle
              </a>
            </div>

            <div className="mt-5 flex items-start gap-2.5">
              <img
                src="/technology/ai-safety-governance/icon-hero-info.svg"
                alt=""
                width={18}
                height={18}
                className="mt-0.5 shrink-0"
              />
              <p
                className="max-w-[512px] font-poppins text-[13.5px] leading-[22.27px] text-[#A9C4C2]"
                style={{ color: "#A9C4C2" }}
              >
                This page explains a governance approach. It doesn&rsquo;t
                certify any system or guarantee that AI is safe.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {HERO_THUMBS.map((thumb) => (
                <div
                  key={thumb.label}
                  className="relative h-[80px] w-[110px] overflow-hidden rounded-[12px] border border-[#7FF0DD]/20"
                >
                  <img
                    src={thumb.src}
                    alt={thumb.label}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.85) 100%)",
                    }}
                  />
                  <span className="absolute inset-x-2 bottom-1.5 z-10 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-white">
                    {thumb.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Eight-gate lifecycle ring illustration */}
          <div className="flex justify-center">
            <img
              src="/technology/ai-safety-governance/hero-lifecycle-ring.svg"
              alt="Eight-gate AI governance lifecycle ring centered on human oversight"
              className="h-auto w-full max-w-[660px] object-contain lg:max-h-[540px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
