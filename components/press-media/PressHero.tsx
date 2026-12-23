import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const mic =
  "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3";

const links = [
  {
    title: "Press kit",
    text: "Assets pending approval",
    href: "#press-kit",
    icon: "M12 4v11M7 10l5 5 5-5M5 20h14",
  },
  {
    title: "Request interview",
    text: "Send a media request",
    href: "#interview",
    icon: mic,
  },
  {
    title: "Official releases",
    text: "In the Newsroom",
    href: "/newsroom",
    icon: "M4 4h13v16H4zM17 8h3v12h-3M7 8h7M7 12h7M7 16h4",
  },
  {
    title: "Brand guidelines",
    text: "Usage and permissions",
    href: "#brand",
    icon: "M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.500-2.500S13 16 15 16h3c2 0 3-1.500 3-4a9 9 0 0 0-9-9zM7.500 11h.010M10 7.500h.010M15 7.500h.010",
  },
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

/* Coordinates match the design, so the whole folder scales as one piece. */
function PressKit() {
  return (
    <svg
      viewBox="440 62 290 232"
      className="w-full"
      role="img"
      aria-label="Press kit folder with logo, photo and fact sheet. Assets pending approval."
    >
      <defs>
        <linearGradient id="kit-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1D6468" />
          <stop offset="1" stopColor="#38D0D8" />
        </linearGradient>
      </defs>

      <rect x="443" y="112" width="274" height="70" rx="9" fill="#0F5C60" />

      <g transform="rotate(-8 508 122)">
        <rect x="471" y="88" width="74" height="75" rx="6" fill="#fff" />
        <text
          x="508"
          y="117"
          textAnchor="middle"
          fontSize="23"
          fontWeight="800"
          fill="#0C3B40"
        >
          ZC
        </text>
        <text
          x="508"
          y="135"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="700"
          fill="#1F6D73"
        >
          LOGO
        </text>
      </g>

      <g transform="rotate(4 582 112)">
        <rect x="546" y="70" width="72" height="92" rx="6" fill="#fff" />
        <rect x="553" y="77" width="58" height="47" rx="3" fill="#CFE7E5" />
        <circle cx="567" cy="90" r="6" fill="#F2C877" />
        <path d="M553 124l20-22 11 12 8-8 19 18z" fill="#1F6D73" />
        <text
          x="582"
          y="136"
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="700"
          fill="#1F6D73"
        >
          PHOTO
        </text>
      </g>

      <g transform="rotate(8 654 122)">
        <rect x="618" y="84" width="73" height="80" rx="6" fill="#fff" />
        <text x="625" y="98" fontSize="7" fontWeight="700" fill="#1F6D73">
          FACT SHEET
        </text>
        <path
          d="M625 108h56M625 118h56M625 128h40"
          stroke="#D5E5E5"
          strokeWidth="4"
        />
      </g>

      <rect
        x="443"
        y="149"
        width="274"
        height="143"
        rx="9"
        fill="url(#kit-front)"
      />
      <text
        x="580"
        y="218"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="#fff"
      >
        PRESS KIT
      </text>
      <text x="580" y="235" textAnchor="middle" fontSize="7.5" fill="#7DF0DF">
        ASSETS PENDING APPROVAL
      </text>

      <circle cx="698" cy="130" r="28" fill="#F2C877" />
      <g
        transform="translate(686 118)"
        fill="none"
        stroke="#0C2529"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d={mic} />
      </g>
    </svg>
  );
}

export default function PressHero() {
  return (
    <section
      className={`${jakarta.className} relative isolate overflow-hidden bg-[#0B2226] text-white`}
    >
      <Image
        src="/prs/1.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
      />
      {/* Darkens the photo so the text stays readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-[#0B2226]/95 via-[#0B2226]/70 to-[#0B2226]/55"
      />

      <div className="mx-auto flex max-w-[1212px] flex-col items-center gap-10 px-6 py-14 lg:min-h-[550px] lg:flex-row lg:justify-between lg:px-0">
        <div className="w-full max-w-[530px]">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#F2C877]">
            <Icon d={mic} className="h-3.5 w-3.5" />
            Company
          </p>

          <h1 className="mt-5 text-[2.75rem] font-extrabold leading-[1.1] tracking-[-0.025em] sm:text-[4rem]">
            Press <span className="text-[#2EE0C8]">&amp; Media</span>
          </h1>

          <p className="mt-4 max-w-[500px] text-base leading-7 text-white/85">
            Official media resources for journalists and creators — company
            facts, brand guidance, press kit assets and a route to request an
            interview.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="#interview"
              className="inline-flex h-12 items-center gap-3 rounded-xl bg-[#2EE0C8] px-6 text-sm font-bold text-[#06282A] transition-colors hover:bg-[#54EAD6]"
            >
              Request an interview <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#press-kit"
              className="inline-flex h-12 items-center rounded-xl border border-white/40 px-6 text-sm font-bold transition-colors hover:bg-white/10"
            >
              Browse the press kit
            </Link>
          </div>

          <p className="mt-4 flex gap-2 text-xs text-white/65">
            <Icon
              d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8v5M12 16v.010"
              className="h-4 w-4 shrink-0 text-[#F2C877]"
            />
            No response time is promised. Assets appear only once approved with
            usage rights.
          </p>
        </div>

        <div className="w-full max-w-[512px]">
          <PressKit />
        </div>
      </div>

      <nav
        aria-label="Press resources"
        className="border-t border-white/10 bg-[#0B2226]/70"
      >
        <ul className="mx-auto grid max-w-[1240px] gap-px sm:grid-cols-2 lg:grid-cols-4">
          {links.map((item) => (
            <li
              key={item.title}
              className="lg:border-r lg:border-white/10 lg:last:border-r-0"
            >
              <Link
                href={item.href}
                className="flex items-center gap-3 px-4 py-4 transition-colors hover:bg-white/5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2EE0C8] text-[#06282A]">
                  <Icon d={item.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{item.title}</span>
                  <span className="block text-xs text-white/65">
                    {item.text}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
