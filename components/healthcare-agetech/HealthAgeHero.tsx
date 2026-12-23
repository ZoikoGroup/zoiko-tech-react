import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const badges = [
  {
    title: "Inclusive by design",
    text: "Readable, simple flows",
    position: "left-[65%] top-[9%]",
    tone: "bg-blue-100 text-blue-700",
    icon: "M12 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM5 8l7 1 7-1M12 9v5l-3 7M12 14l3 7",
  },
  {
    title: "Non-clinical",
    text: "Clear boundaries",
    position: "left-[53%] top-[41.5%]",
    tone: "bg-amber-50 text-amber-600",
    icon: "M12 3l8 3v6c0 4.500-3.300 7.700-8 9-4.700-1.300-8-4.500-8-9V6zM8.500 12l2.500 2.500 4.500-5",
  },
  {
    title: "Caregivers included",
    text: "With consent",
    position: "left-0 top-[70%]",
    tone: "bg-teal-50 text-teal-700",
    icon: "M8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM4 21v-9a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v9M8 15v6M14 21v-6a3 3 0 0 1 6 0v6",
  },
];

// Faint network pattern behind the hero
const nodes = [
  [20, 130],
  [95, 40],
  [180, 175],
  [120, 290],
  [265, 90],
  [330, 260],
  [430, 30],
  [470, 200],
  [560, 300],
  [620, 110],
  [40, 250],
  [350, 140],
];
const links = [
  [0, 1],
  [0, 2],
  [1, 4],
  [2, 4],
  [2, 3],
  [10, 3],
  [0, 10],
  [3, 5],
  [2, 11],
  [4, 11],
  [11, 5],
  [11, 7],
  [4, 6],
  [6, 7],
  [7, 8],
  [6, 9],
  [7, 9],
];

function Icon({ d, className }: { d: string; className: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export default function HealthAgeHero() {
  return (
    <section
      className={`${jakarta.className} relative overflow-hidden bg-linear-to-br from-[#F4FBFA] to-[#EEF3FB] px-6 py-14 sm:px-10 lg:py-0`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 748 306"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full text-[#7C9CCB]/30"
      >
        {links.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="currentColor"
            strokeWidth="0.5"
          />
        ))}
        {nodes.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.5" fill="currentColor" />
        ))}
      </svg>

      {/* Tinted block that bleeds to the right edge */}
      <div
        aria-hidden="true"
        className="absolute right-0 top-0 hidden h-[60%] w-[30.5%] bg-linear-to-br from-[#CFEFEC] to-[#DCE8F8] lg:block"
      />

      <div className="relative mx-auto flex max-w-[1216px] flex-col items-center gap-12 lg:min-h-[550px] lg:flex-row lg:justify-between lg:gap-6">
        <div className="w-full max-w-[520px]">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F6D73]">
            <Icon
              className="h-3.5 w-3.5"
              d="M12 20S3 14.500 3 8.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 9 1.500C21 14.500 12 20 12 20z"
            />
            Solutions · For organizations
          </p>

          <h1 className="mt-5 text-[2.75rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#0C2529] sm:text-[4rem]">
            Healthcare <span className="text-[#1F6D73]">&amp;</span>
            <br />
            <span className="text-[#1F6D73]">AgeTech</span>
          </h1>

          <p className="mt-5 max-w-[500px] text-base leading-7 text-slate-700">
            Help care organizations and AgeTech providers coordinate work,
            design inclusive digital experiences and support caregivers — with
            clear non-clinical boundaries.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="inline-flex h-12 items-center gap-3 rounded-xl bg-[#1F6D73] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#17575C]"
            >
              Request a discussion <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#use-cases"
              className="inline-flex h-12 items-center rounded-xl border border-[#1F6D73]/50 bg-white px-6 text-sm font-semibold text-[#1F6D73] transition-colors hover:bg-teal-50"
            >
              Explore use cases
            </Link>
          </div>

          <div className="mt-6 flex gap-3 rounded-xl bg-white p-4 text-xs leading-5 text-amber-900 shadow-[0_8px_24px_rgba(15,60,70,0.08)]">
            <Icon
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-500"
              d="M12 3L2 21h20zM12 10v4M12 17.500v.010"
            />
            <p>
              <strong>For organizations only.</strong> Not medical advice, not
              an emergency service, and not for patient enquiries. Please don’t
              share patient information here.
            </p>
          </div>
        </div>

        {/* Collage: scales with its width (1em = 10px at 600px) */}
        <div className="@container w-full max-w-[600px] shrink">
          <div className="relative aspect-[334/306] text-[1.667cqw]">
            <div className="absolute left-[6%] top-[7.2%] h-[57.8%] w-[60.8%]">
              <Image
                src="/health/1.png"
                alt="Hands typing on a laptop beside a stethoscope"
                fill
                preload
                sizes="(min-width: 1024px) 365px, 60vw"
                className="object-cover"
              />
            </div>

            <div className="absolute left-[56.9%] top-[50.7%] h-[41.5%] w-[43.1%] border-[0.7em] border-white bg-white shadow-lg">
              <Image
                src="/health/2.png"
                alt="A caregiver holding an older person’s hands"
                fill
                sizes="(min-width: 1024px) 260px, 43vw"
                className="object-cover"
              />
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 334 306"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <path
                d="M108 235L121 263L134 203L149 262L157 242H319"
                stroke="#2DD4BF"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            {badges.map((badge) => (
              <div
                key={badge.title}
                className={`absolute flex items-center gap-[1em] whitespace-nowrap rounded-[1.2em] bg-white px-[1.3em] py-[1.1em] shadow-[0_1em_2.5em_rgba(15,60,70,0.14)] ${badge.position}`}
              >
                <span
                  className={`flex h-[3.4em] w-[3.4em] items-center justify-center rounded-[0.8em] ${badge.tone}`}
                >
                  <Icon d={badge.icon} className="h-[2em] w-[2em]" />
                </span>
                <div>
                  <p className="text-[1.2em] font-bold text-[#0C2529]">
                    {badge.title}
                  </p>
                  <p className="text-[1.1em] text-slate-500">{badge.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
