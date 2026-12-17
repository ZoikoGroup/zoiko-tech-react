import Image from "next/image";

const statusRows = [
  { label: "Reporting period", type: "text", value: "Not yet published" },
  { label: "Last updated", type: "text", value: "Not yet published" },
  { label: "Evidence status", type: "badge", value: "No approved metrics yet" },
  { label: "Methodology", type: "link", value: "How we measure", href: "#how-we-measure" },
] as const;

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#03201F] px-5 sm:px-8 lg:px-[100px]">
      {/* Background forest photo + gradient overlay matching Figma #1588:7840 */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/sustainability/hero-forest.webp"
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
              "linear-gradient(111deg, rgba(0, 20, 21, 0.95) 0%, rgba(0, 20, 21, 0.82) 45%, rgba(0, 20, 21, 0.45) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] pt-[26px] lg:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-10 pb-[64px] pt-[36px] lg:min-h-[611.2px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)] lg:gap-[56px] lg:pb-[88px] lg:pt-[48px]">
          {/* Left hero column */}
          <div className="flex flex-col gap-[16px]">
            <div className="flex items-center gap-[10px]">
              <Image
                src="/sustainability/icon-hero-badge.svg"
                alt=""
                width={18}
                height={18}
                className="shrink-0"
              />
              <span className="font-poppins text-[12px] font-semibold uppercase tracking-[0.24em] text-[#9FE8C9]">
                Responsible business
              </span>
            </div>

            <h1 className="font-plus-jakarta text-[44px] font-bold leading-[1.02] tracking-[-0.025em] sm:text-[56px] lg:text-[66px]">
              <span className="text-white">Sustainability </span>
              <span className="text-[#9FE8C9]">
                &amp;
                <br />
                Impact
              </span>
            </h1>

            <p className="max-w-[560px] pt-[2.76px] font-poppins text-[16.5px] font-normal leading-[1.65] text-[#D3E4E2] sm:text-[18.5px] sm:leading-[30.53px]">
              How Zoiko Tech governs environmental and social priorities,
              <br className="hidden sm:inline" /> measures performance and
              publishes evidence.
            </p>

            <div className="flex flex-wrap items-stretch gap-[14px] pt-[12px]">
              <a
                href="#reports"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#49ebd4]"
              >
                <span>View reports &amp; evidence</span>
                <Image
                  src="/sustainability/icon-arrow-down-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                />
              </a>

              <a
                href="#how-we-measure"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-white/80 px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                How we measure
              </a>
            </div>

            <div className="flex max-w-[520px] items-start gap-[10px] pt-[6px]">
              <div className="shrink-0 pt-[2px]">
                <Image
                  src="/sustainability/icon-hero-note.svg"
                  alt=""
                  width={17}
                  height={20}
                />
              </div>
              <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#B8D3D0]">
                Published data is shown with scope, period and source status.
              </p>
            </div>
          </div>

          {/* Right evidence status card (#1588:7891) */}
          <aside className="relative w-full max-w-[504px] overflow-hidden rounded-[6px] bg-[#F7FBF8] shadow-[0px_40px_80px_0px_rgba(0,0,0,0.4)] lg:justify-self-end">
            {/* Left 8px striped teal/mint accent bar */}
            <div
              className="absolute bottom-0 left-0 top-0 w-[8px]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(180deg, #0E7C71 0px, #0E7C71 14px, #9FE8C9 14px, #9FE8C9 28px)",
              }}
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#DCE8E3] pb-[14px] pl-[32px] pr-[24px] pt-[18px]">
              <span className="font-poppins text-[13px] font-bold uppercase tracking-[0.18em] text-[#17585C]">
                Evidence status
              </span>
              <span className="font-inter text-[12px] font-medium text-[#51666A]">
                Content v2.0
              </span>
            </div>

            {/* Key-value rows */}
            <dl className="py-[6px] pl-[32px] pr-[24px]">
              {statusRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-center gap-[12px] border-b border-dashed border-[#DCE8E3] py-[13px]"
                >
                  <dt className="w-[150px] shrink-0 font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                    {row.label}
                  </dt>
                  <dd className="m-0 flex flex-1 items-center">
                    {row.type === "text" && (
                      <span className="font-poppins text-[14.5px] font-semibold leading-[23.93px] text-[#0B1F22]">
                        {row.value}
                      </span>
                    )}
                    {row.type === "badge" && (
                      <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DC] px-[9px] pb-[4px] pt-[3px]">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#C8902A]" />
                        <span className="font-poppins text-[11.5px] font-semibold text-[#7A5408]">
                          {row.value}
                        </span>
                      </span>
                    )}
                    {row.type === "link" && (
                      <a
                        href={row.href}
                        className="inline-flex items-center gap-[7px] font-poppins text-[14.5px] font-semibold leading-[23.93px] text-[#1E6E73] hover:underline"
                      >
                        <span>{row.value}</span>
                        <Image
                          src="/sustainability/icon-arrow-down-teal.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            {/* 4-step wave visual */}
            <div className="pb-[20px] pl-[32px] pr-[24px] pt-[12px]">
              <Image
                src="/sustainability/hero-evidence-wave.svg"
                alt="1 Govern, 2 Measure, 3 Review, 4 Publish"
                width={448}
                height={128}
                className="h-auto w-full"
              />
            </div>

            {/* Footer bar */}
            <div className="flex flex-wrap items-center justify-between gap-[10px] bg-[#EAF4F0] pb-[16px] pl-[32px] pr-[24px] pt-[14px]">
              <span className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                We show no metric until it’s approved.
              </span>
              <a
                href="#reports"
                className="font-poppins text-[13px] font-semibold leading-[1.65] text-[#1E6E73] underline hover:text-[#17585C]"
              >
                Reports library →
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
