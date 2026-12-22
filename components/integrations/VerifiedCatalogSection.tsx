import Image from "next/image";

const integrationTypes = [
  {
    title: "Native",
    description: "Built and supported by Zoiko Tech.",
    icon: "/integrations/icon-cat-native.svg",
  },
  {
    title: "Partner-maintained",
    description: "Built and supported by a partner.",
    icon: "/integrations/icon-cat-partner.svg",
  },
  {
    title: "Standards-based pattern",
    description: "Uses open standards you implement.",
    icon: "/integrations/icon-cat-standards.svg",
  },
  {
    title: "Reference architecture",
    description: "An illustrative design to adapt.",
    icon: "/integrations/icon-cat-reference.svg",
  },
] as const;

export function VerifiedCatalogSection() {
  return (
    <section className="w-full bg-white pb-[50px] pt-[46px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] lg:grid-cols-[645.91px_minmax(0,1fr)] lg:min-h-[519.92px]">
          {/* Left Content (#1724:9949) */}
          <div className="flex flex-col p-6 sm:p-[40px]">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1E6E73]">
              INTEGRATION CATALOG
            </p>

            <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F22] sm:text-[34px] sm:leading-[38.08px]">
              Verified integrations
            </h2>

            {/* Dashed Status Box (#1724:9956) */}
            <div className="mt-4 flex items-center gap-4 rounded-[16px] border-[1.6px] border-dashed border-[#CDE6E2] bg-[#EEFAF8] p-5">
              <span className="font-[family-name:var(--font-plus-jakarta)] text-[40px] font-extrabold leading-none text-[#1E6E73]">
                0
              </span>
              <p className="font-[family-name:var(--font-poppins)] text-[16px] leading-[26.4px] text-[#0B1F22]">
                No verified integrations are listed yet. Entries appear only
                once their operator, support state and compatibility are
                approved.
              </p>
            </div>

            <p className="pt-[22px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
              When listed, each integration will be labeled by type:
            </p>

            {/* 2x2 Label Cards Grid (#1724:9966) */}
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {integrationTypes.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col rounded-[14px] border-[0.8px] border-[#D5E8E6] p-4"
                >
                  <div className="flex items-center gap-2">
                    <img
                      src={item.icon}
                      alt=""
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px] shrink-0"
                    />
                    <span className="font-[family-name:var(--font-poppins)] text-[14.5px] font-bold leading-[23.92px] text-[#0B1F22]">
                      {item.title}
                    </span>
                  </div>
                  <p className="pt-1 font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#51666A]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Photo (#1724:10011) */}
          <div
            className="relative min-h-[280px] w-full lg:min-h-[518.33px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/integrations/catalog-network.webp"
              alt="Global network of connections"
              fill
              sizes="(max-width: 1024px) 100vw, 528px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
