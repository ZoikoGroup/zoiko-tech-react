import Image from "next/image";

const governanceLayers = [
  {
    icon: "/leadership-and-governance/icon-model-group.svg",
    title: "Zoiko Group context",
    description: (
      <>
        Zoiko Tech is a Zoiko Group company. Group-level governance
        <br className="hidden lg:block" /> applies only where stated.
      </>
    ),
    scope: "Where applicable",
  },
  {
    icon: "/leadership-and-governance/icon-model-leadership.svg",
    title: "Zoiko Tech leadership",
    description: (
      <>
        Sets direction and is accountable for Zoiko Tech’s decisions and
        <br className="hidden lg:block" /> risk.
      </>
    ),
    scope: "Company-wide",
  },
  {
    icon: "/leadership-and-governance/icon-model-functional.svg",
    title: "Functional ownership",
    description: (
      <>
        Named owners for technology, security, privacy, legal and
        <br className="hidden lg:block" /> compliance areas.
      </>
    ),
    scope: "By function",
  },
  {
    icon: "/leadership-and-governance/icon-model-delivery.svg",
    title: "Delivery teams",
    description: (
      <>
        Build and run products within the controls their functional
        <br className="hidden lg:block" /> owners set.
      </>
    ),
    scope: "By product",
  },
  {
    icon: "/leadership-and-governance/icon-model-assurance.svg",
    title: "Review & assurance",
    description: (
      <>
        Checks that decisions and controls work as intended, with
        <br className="hidden lg:block" /> escalation where needed.
      </>
    ),
    scope: "Independent where required",
  },
];

export default function GovernanceModelSection() {
  return (
    <section
      id="governance-model"
      className="relative w-full overflow-hidden bg-[#063235] py-[50px]"
    >
      {/* Vertical stripe mask */}
      <img
        src="/leadership-and-governance/governance-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-2 lg:gap-[56px]">
          {/* Left column */}
          <div className="flex flex-col gap-[44px]">
            <div className="flex flex-col gap-[12px]">
              <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
                Governance model
              </span>

              <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47px]">
                How responsibility flows
              </h2>

              <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#A9C4C2]">
                <span className="lg:whitespace-nowrap">
                  A public view of the oversight layers. Scope labels show what
                </span>
                <br className="hidden lg:block" />{" "}
                <span className="lg:whitespace-nowrap">
                  each layer is responsible for; detailed charters are published
                </span>
                <br className="hidden lg:block" /> under Disclosures when
                approved.
              </p>
            </div>

            <ol className="relative flex flex-col gap-[12px]">
              {/* Vertical dashed spine behind icon boxes */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[40px] left-[47px] top-[40px] z-0 border-l-2 border-dashed border-[#2FE0C8]/45"
              />

              {governanceLayers.map((layer) => (
                <li
                  key={layer.title}
                  className="relative z-10 flex items-center gap-[16px] rounded-[18px] border border-[#7FF0DD]/20 bg-white/[0.04] px-[16px] pb-[16px] pt-[15px]"
                >
                  <div className="flex h-[64px] w-[64px] shrink-0 items-center justify-center rounded-[18px] border border-[#2FE0C8] bg-[#063235]">
                    <Image
                      src={layer.icon}
                      alt=""
                      width={28}
                      height={28}
                      className="shrink-0"
                    />
                  </div>

                  <div className="flex flex-1 flex-col">
                    <h3 className="font-plus-jakarta text-[18px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                      {layer.title}
                    </h3>

                    <p className="pb-[7px] font-poppins text-[14px] font-normal leading-[1.65] text-[#A9C4C2]">
                      {layer.description}
                    </p>

                    <span className="inline-flex self-start rounded-[6px] bg-[#2FE0C8]/10 px-[8px] pb-[4px] pt-[3px] font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#7FF0DD]">
                      {layer.scope}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right column: Office visual card */}
          <div
            className="relative h-[420px] w-full overflow-hidden rounded-[26px] sm:h-[520px] lg:h-[602px]"
            style={{
              background:
                "linear-gradient(148deg, rgba(6, 50, 53, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <Image
              src="/leadership-and-governance/governance-office.webp"
              alt="Modern office corridor representing clear lines of accountability"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover opacity-75"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 40%, rgba(0, 20, 21, 0.9) 100%)",
              }}
            />

            <div className="absolute bottom-[24px] left-[24px] right-[24px] z-10 flex flex-col gap-[2px]">
              <h3 className="font-plus-jakarta text-[20px] font-bold text-white">
                Clear lines of accountability
              </h3>
              <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#C4D9D7]">
                Each layer knows what it owns, what it escalates and who it
                answers
                <br className="hidden lg:block" /> to.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
