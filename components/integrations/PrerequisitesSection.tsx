import Image from "next/image";

const prerequisiteItems = [
  {
    title: "Supported version",
    description: "Which product and API version it works with.",
    icon: "/integrations/icon-pre-version.svg",
  },
  {
    title: "Data direction",
    description: "What flows where — and what doesn’t.",
    icon: "/integrations/icon-pre-direction.svg",
  },
  {
    title: "Permissions",
    description: "The minimum access the integration needs.",
    icon: "/integrations/icon-pre-permissions.svg",
  },
  {
    title: "Region",
    description: "Where it’s available, and any restrictions.",
    icon: "/integrations/icon-pre-region.svg",
  },
  {
    title: "Dependencies",
    description: "Other services or accounts it relies on.",
    icon: "/integrations/icon-pre-dependencies.svg",
  },
] as const;

export function PrerequisitesSection() {
  return (
    <section className="w-full bg-white pb-[50px] pt-[59px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-[511.2px_minmax(0,1fr)]">
          {/* Left Photo Card (#1724:10388) */}
          <div
            className="relative h-[440px] w-full overflow-hidden rounded-[24px] lg:h-[603.89px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/integrations/prereq-engineers.webp"
              alt="Engineers reviewing a system diagram"
              fill
              sizes="(max-width: 1024px) 100vw, 511px"
              className="object-cover"
            />
            <span className="absolute left-[18px] top-[18px] z-10 inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
              <span className="h-[6px] w-[6px] rounded-[3px] bg-[#17585C]" />
              <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                FEASIBILITY CHECKLIST
              </span>
            </span>
          </div>

          {/* Right Checklist Column (#1724:10393) */}
          <div className="flex flex-col">
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              PREREQUISITES
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Before you build
            </h2>
            <p className="mt-3 font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A]">
              Questions every verified listing will answer.
            </p>

            <ul className="mt-6 flex flex-col gap-3">
              {prerequisiteItems.map((item) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[48px_minmax(0,1fr)] items-center gap-[14px] rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-4"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#DDF4F2]">
                    <img
                      src={item.icon}
                      alt=""
                      width={20}
                      height={20}
                      className="h-5 w-5"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold text-[#0B1F22]">
                      {item.title}
                    </span>
                    <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[24px] text-[#51666A]">
                      {item.description}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
