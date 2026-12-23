"use client";

import {
  Accessibility,
  Building2,
  Check,
  Eye,
  HeartHandshake,
  PhoneCall,
  Shuffle,
  Users,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Audiences", href: "#audiences" },
  { label: "Challenges", href: "#challenges" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Journey", href: "#journey" },
  { label: "Inclusive design", href: "#inclusive-design" },
  { label: "Data", href: "#data" },
  { label: "Readiness", href: "#readiness" },
  { label: "FAQ", href: "#faq" },
  { label: "Talk to us", href: "#talk-to-us" },
] as const;

const AUDIENCES = [
  {
    id: "healthcare-organizations",
    title: "Healthcare organizations",
    description: "Administrative and coordination needs around care.",
    bullets: ["Operational coordination", "Information handoffs"] as const,
    footerNote: "Clinical decisions stay with clinicians.",
    image: "/health/3.png",
    alt: "Healthcare reception desk and clinical corridor",
    icon: Building2,
  },
  {
    id: "agetech-providers",
    title: "AgeTech providers",
    description: "Digital services designed for older adults.",
    bullets: [
      "Age-inclusive experiences",
      "Caregiver roles and consent",
    ] as const,
    footerNote: "Suitability is confirmed per product.",
    image: "/health/4.png",
    alt: "Clinician typing on a laptop beside a stethoscope",
    icon: HeartHandshake,
  },
  {
    id: "care-operations-teams",
    title: "Care operations teams",
    description: "Teams coordinating support across people and places.",
    bullets: ["Scheduling and handoffs", "Visibility across teams"] as const,
    footerNote: "No patient-service routes on this page.",
    image: "/health/5.png",
    alt: "Caregiver holding hands with an older adult",
    icon: Users,
  },
] as const;

const CHALLENGES = [
  {
    id: "coordination",
    title: "Coordination",
    description: "Many people and teams involved in one person's support.",
    icon: PhoneCall,
  },
  {
    id: "accessibility",
    title: "Accessibility",
    description: "Digital services that don't work well for older adults.",
    icon: Accessibility,
  },
  {
    id: "information-handoffs",
    title: "Information handoffs",
    description: "Details lost as responsibility changes hands.",
    icon: Shuffle,
  },
  {
    id: "operational-visibility",
    title: "Operational visibility",
    description: "Hard to see where help is needed next.",
    icon: Eye,
  },
] as const;

const USE_CASES = [
  {
    id: "care-operations",
    badge: "CONDITIONAL",
    title: "Care operations",
    description: "Coordinate rotas, tasks and handoffs across care teams.",
    scope: "Non-clinical administration",
    dependsOn: "Clear roles and existing systems",
    image: "/health/6.png",
    alt: "Caregiver supporting an older adult's hands",
  },
  {
    id: "inclusive-digital-experiences",
    badge: "CONDITIONAL",
    title: "Inclusive digital experiences",
    description: "Design services older adults can use with confidence.",
    scope: "Interface and journey design",
    dependsOn: "Accessibility review and user testing",
    image: "/health/7.png",
    alt: "Hands using a laptop with medical instruments on desk",
  },
  {
    id: "caregiver-coordination",
    badge: "CONDITIONAL",
    title: "Caregiver coordination",
    description: "Help family and professional caregivers stay aligned.",
    scope: "Communication and roles",
    dependsOn: "Consent and role definitions",
    image: "/health/8.png",
    alt: "Care coordinator smiling outdoors in a white coat",
  },
  {
    id: "administrative-workflow",
    badge: "CONDITIONAL",
    title: "Administrative workflow",
    description: "Reduce repetitive paperwork around care.",
    scope: "Back-office processes",
    dependsOn: "Process mapping and data review",
    image: "/health/9.png",
    alt: "Operations team reviewing care documentation on laptops",
  },
] as const;

const JOURNEY_STEPS = [
  {
    step: "1",
    title: "Organization assessment",
    description: "Understand goals, people and current tools.",
    gate: "DISCOVERY",
    image: "/health/10.png",
    alt: "Team discussing goals with sticky notes in a workshop",
    imageSide: "left" as const,
  },
  {
    step: "2",
    title: "Scope",
    description: "Agree what's in and out \u2014 non-clinical by default.",
    gate: "GATE: SCOPE SIGN-OFF",
    image: "/health/11.png",
    alt: "Stakeholders reviewing scope documents together",
    imageSide: "right" as const,
  },
  {
    step: "3",
    title: "Data & clinical review",
    description: "Check data types and any clinical-safety implications.",
    gate: "GATE: REVIEW REQUIRED",
    image: "/health/12.png",
    alt: "Healthcare facility intake counter",
    imageSide: "left" as const,
  },
  {
    step: "4",
    title: "Integration review",
    description: "Assess interfaces and responsibilities.",
    gate: "GATE: TECHNICAL REVIEW",
    image: "/health/13.png",
    alt: "Technical specialist inspecting systems on a laptop",
    imageSide: "right" as const,
  },
  {
    step: "5",
    title: "Evaluation",
    description: "Pilot carefully and measure against agreed goals.",
    gate: "CONDITIONAL",
    image: "/health/14.png",
    alt: "Clinician reviewing evaluation metrics on a laptop",
    imageSide: "left" as const,
  },
] as const;

export default function HealthAgeSections() {
  return (
    <>
      {/* Sub-Navigation Bar */}
      <section className="w-full border-b border-[#E5ECEC] bg-white">
        <div className="mx-auto max-w-[1400px] overflow-x-auto px-6 sm:px-10 lg:px-14">
          <nav
            aria-label="Healthcare sections"
            className="flex items-center gap-7 whitespace-nowrap py-4 text-[12.5px] font-medium text-[#52686A]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="transition-colors duration-200 hover:text-[#072224]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Section 1: Who It's For */}
      <section
        id="audiences"
        className="w-full bg-white py-14 text-[#072224] sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                WHO IT&apos;S FOR
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.08] tracking-[-0.025em] text-[#072224] sm:text-[40px]">
                <span className="block">Built for organizations, not</span>
                <span className="block">patients</span>
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Three audiences this page is designed to help.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {AUDIENCES.map((aud) => {
              const Icon = aud.icon;
              return (
                <article
                  key={aud.id}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#E6ECEC] bg-white shadow-[0_8px_24px_rgba(7,34,36,0.05)] transition-shadow duration-200 hover:shadow-[0_12px_30px_rgba(7,34,36,0.09)]"
                >
                  <div className="relative h-[196px] w-full overflow-hidden bg-[#072224]">
                    <img
                      src={aud.image}
                      alt={aud.alt}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between px-6 pb-6 pt-7">
                    <div className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[#DCEAE8] bg-[#E8F4F2] text-[#16736E] shadow-sm">
                      <Icon
                        className="h-4.5 w-4.5"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="text-[17px] font-bold text-[#072224]">
                        {aud.title}
                      </h3>
                      <p className="mt-1.5 text-[12.5px] leading-[1.5] text-[#5D7375]">
                        {aud.description}
                      </p>

                      <ul className="mt-4 space-y-2 text-[12.5px] text-[#354E50]">
                        {aud.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-center gap-2">
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-[#16736E]"
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 rounded-[8px] bg-[#FFF8EA] px-3.5 py-2.5 text-[11.5px] font-medium text-[#7B5A24]">
                      {aud.footerNote}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 2: Problem Landscape */}
      <section
        id="challenges"
        className="relative w-full overflow-hidden bg-[#031415] py-16 text-white sm:py-20"
      >
        {/* Constellations overlay */}
        <svg
          viewBox="0 0 1440 420"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <line
            x1="120"
            y1="0"
            x2="290"
            y2="120"
            stroke="#7A95D8"
            strokeOpacity="0.3"
          />
          <line
            x1="290"
            y1="120"
            x2="180"
            y2="380"
            stroke="#7A95D8"
            strokeOpacity="0.25"
          />
          <line
            x1="560"
            y1="240"
            x2="780"
            y2="80"
            stroke="#7A95D8"
            strokeOpacity="0.3"
          />
          <line
            x1="780"
            y1="80"
            x2="1020"
            y2="195"
            stroke="#7A95D8"
            strokeOpacity="0.3"
          />
          <line
            x1="1020"
            y1="195"
            x2="1240"
            y2="40"
            stroke="#7A95D8"
            strokeOpacity="0.25"
          />
          <circle cx="290" cy="120" r="3" fill="#8AA5E8" fillOpacity="0.55" />
          <circle cx="780" cy="80" r="3" fill="#8AA5E8" fillOpacity="0.55" />
          <circle cx="1020" cy="195" r="3" fill="#8AA5E8" fillOpacity="0.55" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7D9E9D]">
                PROBLEM LANDSCAPE
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[38px]">
                Where care work gets harder
              </h2>
            </div>
            <p className="text-[13px] text-[#9BB4B4] lg:pb-1">
              Evidence-neutral descriptions of common challenges.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHALLENGES.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.id}
                  className="rounded-[18px] border border-[#1B4142] bg-[#082224]/80 p-6 backdrop-blur-[2px] transition-colors duration-200 hover:border-[#2DD4BF]/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0C3637] text-[#2DD4BF]">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-5 text-[15.5px] font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[12.5px] leading-[1.55] text-[#A4BDBD]">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Use-Case Taxonomy */}
      <section
        id="use-cases"
        className="w-full bg-[#EEF8F7] py-16 text-[#072224] sm:py-20"
      >
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5D7375]">
                USE-CASE TAXONOMY
              </p>
              <h2 className="mt-2 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#072224] sm:text-[38px]">
                Four illustrative use cases
              </h2>
            </div>
            <p className="text-[13px] text-[#5D7375] lg:pb-1">
              Each is conditional &mdash; offerings are confirmed only through
              review.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {USE_CASES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-[20px] border border-[#DCEAE8] bg-white shadow-[0_8px_24px_rgba(7,34,36,0.05)] sm:flex-row"
              >
                <div className="relative h-[200px] w-full shrink-0 sm:h-auto sm:w-[37%]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EEFC] px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#4C66C4]">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#4C66C4]"
                        aria-hidden="true"
                      />
                      {item.badge}
                    </span>

                    <h3 className="mt-2.5 text-[18px] font-bold text-[#072224]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#5D7375]">
                      {item.description}
                    </p>
                  </div>

                  <dl className="mt-5 space-y-2.5 text-[12px]">
                    <div>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#16736E]">
                        SCOPE
                      </dt>
                      <dd className="mt-0.5 text-[#2D4345]">{item.scope}</dd>
                    </div>
                    <div>
                      <dt className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#16736E]">
                        DEPENDS ON
                      </dt>
                      <dd className="mt-0.5 text-[#2D4345]">
                        {item.dependsOn}
                      </dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
