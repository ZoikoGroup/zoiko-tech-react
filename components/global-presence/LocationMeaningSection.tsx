import Image from "next/image";

const LEGEND_ITEMS = [
  {
    icon: "/global-presence/icon-legend-physical.svg",
    title: "Physical presence",
    description: "A verified office or workplace where Zoiko Tech operates.",
  },
  {
    icon: "/global-presence/icon-legend-entity.svg",
    title: "Legal entity presence",
    description:
      "Which company is legally responsible in a market — shown separately.",
  },
  {
    icon: "/global-presence/icon-legend-service.svg",
    title: "Service availability",
    description:
      "Whether a product is offered in a market — confirmed per product.",
  },
  {
    icon: "/global-presence/icon-legend-planned.svg",
    title: "Planned location",
    description: "Labelled “planned” and never counted as active.",
  },
];

export default function LocationMeaningSection() {
  return (
    <section
      id="what-a-location-means"
      className="w-full bg-white py-[50px]"
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[48px] px-6 sm:px-[32px]">
        {/* Section header with B */}
        <div className="flex items-start gap-[18px] sm:gap-[24px]">
          <div className="w-[72px] shrink-0 sm:w-[120px]">
            <span
              aria-hidden="true"
              className="block font-plus-jakarta text-[72px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#1E6E73] sm:text-[96px]"
            >
              B
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <span className="font-poppins text-[12px] font-semibold uppercase leading-none tracking-[0.24em] text-[#51666A]">
              Reading the map
            </span>
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[44px]">
              What a location means
            </h2>
          </div>
        </div>

        {/* Two-column content */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-[56px]">
          {/* Left editorial statement */}
          <div className="flex flex-col gap-[19px]">
            <p className="font-plus-jakarta text-[28px] font-bold leading-[1.25] tracking-[-0.02em] text-[#012226] sm:text-[34px]">
              An office tells you{" "}
              <span className="inline-block border-b-[3px] border-[#2FE0C8] text-[#1E6E73]">
                where we are
              </span>{" "}
              — not, by itself, where a product is offered or which entity
              serves you.
            </p>

            <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A]">
              Physical office presence does not by itself define product
              availability, legal entity coverage or local support. Each of
              these is confirmed separately.
            </p>
          </div>

          {/* Right Legend card */}
          <div className="overflow-hidden rounded-[4px] border-2 border-[#012226] bg-white shadow-[8px_8px_0px_0px_#DDF4F2]">
            <div className="flex items-center justify-between bg-[#012226] px-[20px] py-[14px]">
              <span className="font-poppins text-[14px] font-bold uppercase tracking-[0.1857em] text-[#3FE6CF]">
                Legend
              </span>
              <span className="font-poppins text-[14px] font-bold uppercase tracking-[0.1857em] text-[#3FE6CF]">
                4 symbols
              </span>
            </div>

            <ul className="divide-y divide-[#D5E8E6]">
              {LEGEND_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="flex items-center gap-[20px] px-[20px] py-[18px]"
                >
                  <Image
                    src={item.icon}
                    alt=""
                    width={44}
                    height={44}
                    className="shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-plus-jakarta text-[17px] font-bold text-[#0B1F22]">
                      {item.title}
                    </h3>
                    <p className="mt-[1px] font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-[10px] border-t border-[#D5E8E6] bg-[#EEFAF8] px-[20px] py-[14px]">
              <Image
                src="/global-presence/icon-legend-info.svg"
                alt=""
                width={17}
                height={44}
                className="h-[22px] w-[17px] shrink-0 object-contain"
              />
              <p className="font-poppins text-[14px] font-normal leading-[1.65] text-[#51666A]">
                Only “physical presence” is shown in our location registry.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
