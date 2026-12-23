"use client";

import {
  Activity,
  ArrowRight,
  ArrowRightLeft,
  Compass,
  DollarSign,
  Info,
  ShieldCheck,
} from "lucide-react";

const BOTTOM_STRIP_ITEMS = [
  {
    id: "architects",
    title: "Architects",
    subtitle: "Patterns & models",
    icon: Compass,
  },
  {
    id: "security",
    title: "Security",
    subtitle: "Controls & roles",
    icon: ShieldCheck,
  },
  {
    id: "operations",
    title: "Operations",
    subtitle: "Resilience",
    icon: Activity,
  },
  {
    id: "procurement",
    title: "Procurement",
    subtitle: "Cost drivers",
    icon: DollarSign,
  },
  {
    id: "migration",
    title: "Migration",
    subtitle: "Journey & gates",
    icon: ArrowRightLeft,
  },
] as const;

export default function CloudInfraHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#041415] text-white"
      aria-label="Cloud Infrastructure"
    >
      {/* Background image with dark gradient overlay */}
      <img
        src="/infra/1.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-35"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(45,212,191,0.16),transparent_42%),linear-gradient(90deg,rgba(4,20,21,0.92)_0%,rgba(4,20,21,0.72)_50%,rgba(4,20,21,0.88)_100%)]"
        aria-hidden="true"
      />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1400px] px-6 pb-12 pt-16 sm:px-10 md:pt-20 lg:px-14 lg:pb-16 lg:pt-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <p className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A9E9D]">
              <span className="text-[#2DD4BF]" aria-hidden="true">
                &rsaquo;
              </span>
              <span>TECHNOLOGY</span>
              <span className="text-[#4A6B6B]" aria-hidden="true">
                /
              </span>
              <span>CLOUD</span>
            </p>

            <h1 className="text-[44px] font-bold leading-[1.03] tracking-[-0.03em] sm:text-[54px] lg:text-[62px]">
              <span className="block text-white">Cloud</span>
              <span className="block bg-gradient-to-r from-[#2DD4BF] via-[#5EEAD4] to-[#E2FBF7] bg-clip-text text-transparent">
                Infrastructure
              </span>
            </h1>

            <p className="mt-5 max-w-[460px] text-[15px] leading-[1.6] text-[#B8CECD] sm:text-[16px]">
              Evaluate cloud architecture with clarity &mdash; deployment
              models, reference patterns, security responsibilities, resilience
              and migration, all framed around your requirements.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#2DD4BF] px-5 py-3 text-[13px] font-semibold text-[#041415] shadow-[0_6px_20px_rgba(45,212,191,0.25)] transition-colors duration-200 hover:bg-[#5EEAD4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041415]"
              >
                <span>Request an architecture discussion</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href="#"
                className="inline-flex items-center justify-center rounded-[8px] border border-white/25 bg-[#061E20]/60 px-5 py-3 text-[13px] font-semibold text-white backdrop-blur-[2px] transition-colors duration-200 hover:border-white/50 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#041415]"
              >
                View reference architecture
              </a>
            </div>

            <div className="mt-5 flex items-start gap-2 text-[11.5px] leading-[1.5] text-[#8DA8A7]">
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A754]"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <p>
                Architecture shown is illustrative. No providers, regions,
                uptime or certifications are implied.
              </p>
            </div>
          </div>

          {/* Right Architecture Diagram Column */}
          <div className="relative flex flex-col items-center justify-center lg:col-span-7">
            <div className="relative h-[380px] w-full max-w-[600px] sm:h-[420px]">
              {/* Diagonal connector lines SVG */}
              <svg
                viewBox="0 0 600 420"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="300"
                  y1="190"
                  x2="130"
                  y2="82"
                  stroke="#2DD4BF"
                  strokeWidth="1.25"
                  strokeOpacity="0.45"
                />
                <line
                  x1="300"
                  y1="190"
                  x2="470"
                  y2="82"
                  stroke="#2DD4BF"
                  strokeWidth="1.25"
                  strokeOpacity="0.45"
                />
                <line
                  x1="300"
                  y1="190"
                  x2="130"
                  y2="305"
                  stroke="#2DD4BF"
                  strokeWidth="1.25"
                  strokeOpacity="0.45"
                />
                <line
                  x1="300"
                  y1="190"
                  x2="470"
                  y2="305"
                  stroke="#2DD4BF"
                  strokeWidth="1.25"
                  strokeOpacity="0.45"
                />
              </svg>

              {/* Center Trust Boundary Box */}
              <div className="absolute left-1/2 top-[190px] flex h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[26px] border border-dashed border-[#D4A754]/70 bg-[radial-gradient(circle,rgba(45,212,191,0.28)_0%,rgba(6,35,37,0.45)_62%,transparent_100%)] sm:h-[245px] sm:w-[245px]">
                <span className="absolute -top-3 bg-[#041415]/90 px-2.5 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#E5B85C]">
                  TRUST BOUNDARY
                </span>

                <div className="flex h-[74px] w-[74px] items-center justify-center rounded-full border-2 border-[#5EEAD4]/80 bg-[#072628] shadow-[0_0_28px_rgba(45,212,191,0.35)]">
                  <ShieldCheck
                    className="h-8 w-8 text-[#5EEAD4]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-[12px] font-semibold tracking-[0.01em] text-white">
                  Identity &amp; policy
                </p>
              </div>

              {/* Top-left Cloud: Public cloud Environment A */}
              <div className="absolute left-[2%] top-[18px] w-[148px] sm:left-[4%] sm:w-[164px]">
                <svg
                  viewBox="0 0 180 96"
                  className="h-auto w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M36 88H146C163 88 176 75 176 59C176 44 165 32 150 31C146 15 132 4 115 4C103 4 92 10 86 19C82 17 77 16 72 16C54 16 39 30 37 48C20 49 6 63 6 70C6 80 19 88 36 88Z"
                    fill="#0D3C3E"
                    fillOpacity="0.92"
                    stroke="#4FBDB0"
                    strokeWidth="1.25"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 text-center">
                  <p className="text-[11px] font-semibold text-white">
                    Public cloud
                  </p>
                  <p className="text-[9.5px] text-[#8CC5C0]">Environment A</p>
                </div>
              </div>

              {/* Top-right Cloud: Public cloud Environment B */}
              <div className="absolute right-[2%] top-[18px] w-[148px] sm:right-[4%] sm:w-[164px]">
                <svg
                  viewBox="0 0 180 96"
                  className="h-auto w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M36 88H146C163 88 176 75 176 59C176 44 165 32 150 31C146 15 132 4 115 4C103 4 92 10 86 19C82 17 77 16 72 16C54 16 39 30 37 48C20 49 6 63 6 70C6 80 19 88 36 88Z"
                    fill="#0D3C3E"
                    fillOpacity="0.92"
                    stroke="#4FBDB0"
                    strokeWidth="1.25"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 text-center">
                  <p className="text-[11px] font-semibold text-white">
                    Public cloud
                  </p>
                  <p className="text-[9.5px] text-[#8CC5C0]">Environment B</p>
                </div>
              </div>

              {/* Left Image Card: NETWORK */}
              <div className="absolute left-0 top-[152px] h-[76px] w-[76px] overflow-hidden rounded-[14px] border border-white/25 bg-[#072628] shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:left-[2%] sm:h-[84px] sm:w-[84px]">
                <img
                  src="/infra/2.png"
                  alt="Network patch panel cables"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#031214]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-1.5 left-2 text-[9px] font-bold uppercase tracking-[0.1em] text-white">
                  NETWORK
                </span>
              </div>

              {/* Right Image Card: OPERATIONS */}
              <div className="absolute right-0 top-[156px] h-[76px] w-[76px] overflow-hidden rounded-[14px] border border-white/25 bg-[#072628] shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:right-[2%] sm:h-[84px] sm:w-[84px]">
                <img
                  src="/infra/3.png"
                  alt="Operations center engineers monitoring systems"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#031214]/90 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute bottom-1.5 left-2 text-[9px] font-bold uppercase tracking-[0.1em] text-white">
                  OPERATIONS
                </span>
              </div>

              {/* Bottom-left Server Rack: On-premises */}
              <div className="absolute bottom-[40px] left-[8%] flex flex-col items-center sm:left-[12%]">
                <div className="flex h-[82px] w-[62px] flex-col justify-between rounded-[8px] border border-[#3E8E8A] bg-[#0B2D30] p-2 shadow-[0_8px_18px_rgba(0,0,0,0.4)]">
                  <div className="h-2.5 w-full rounded-[3px] bg-[#164E50]" />
                  <div className="h-2.5 w-full rounded-[3px] bg-[#164E50]" />
                  <div className="h-2.5 w-full rounded-[3px] bg-[#164E50]" />
                  <div className="h-2.5 w-full rounded-[3px] bg-[#164E50]" />
                </div>
                <p className="mt-2 text-[11px] font-semibold text-white">
                  On-premises
                </p>
              </div>

              {/* Bottom-right Cloud: Private cloud Dedicated */}
              <div className="absolute bottom-[36px] right-[2%] w-[148px] sm:right-[4%] sm:w-[164px]">
                <svg
                  viewBox="0 0 180 96"
                  className="h-auto w-full drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M36 88H146C163 88 176 75 176 59C176 44 165 32 150 31C146 15 132 4 115 4C103 4 92 10 86 19C82 17 77 16 72 16C54 16 39 30 37 48C20 49 6 63 6 70C6 80 19 88 36 88Z"
                    fill="#0D3C3E"
                    fillOpacity="0.92"
                    stroke="#4FBDB0"
                    strokeWidth="1.25"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center pt-5 text-center">
                  <p className="text-[11px] font-semibold text-white">
                    Private cloud
                  </p>
                  <p className="text-[9.5px] text-[#8CC5C0]">Dedicated</p>
                </div>
              </div>

              {/* Diagram Footer Caption */}
              <p className="absolute inset-x-0 bottom-0 text-center text-[9.5px] uppercase tracking-[0.14em] text-[#6B8887]">
                ILLUSTRATIVE &bull; NO PROVIDERS OR REGIONS IMPLIED
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 5-Item Strip */}
      <div className="relative z-10 w-full border-t border-white/10 bg-[#020B0C]/80 backdrop-blur-[2px]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 px-6 sm:grid-cols-3 sm:px-10 lg:grid-cols-5 lg:px-14">
          {BOTTOM_STRIP_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href="#"
                className={`group flex items-start gap-3 py-4 transition-colors hover:bg-white/[0.03] lg:px-5 ${
                  idx > 0 ? "lg:border-l lg:border-white/10" : "lg:pl-0"
                }`}
              >
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#2DD4BF]"
                  strokeWidth={1.85}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-white group-hover:text-[#5EEAD4]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[#8AA5A4]">
                    {item.subtitle}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
