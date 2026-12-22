import Image from "next/image";

const visualStripItems = [
  {
    eyebrow: "TECHNOLOGY",
    caption: "Software and tools",
    image: "/supplier/strip-technology.webp",
  },
  {
    eyebrow: "LOGISTICS",
    caption: "Goods delivered well",
    image: "/supplier/strip-logistics.webp",
  },
  {
    eyebrow: "SERVICES",
    caption: "Expertise we rely on",
    image: "/supplier/strip-services.webp",
  },
  {
    eyebrow: "OPERATIONS",
    caption: "Workplaces that run",
    image: "/supplier/strip-operations.webp",
  },
] as const;

export function SourcingNoticesAndStripSection() {
  return (
    <>
      {/* Opportunities & sourcing notices (#1649:5969) */}
      <section className="w-full bg-white py-[72px] lg:py-[96px]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#D5E8E6] bg-white lg:grid-cols-[minmax(0,645.91fr)_minmax(0,528.49fr)]">
            <div className="flex flex-col p-[28px] sm:p-[44px]">
              <span className="font-poppins text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1E6E73]">
                Opportunities &amp; sourcing notices
              </span>

              <h2 className="pt-[10px] font-plus-jakarta text-[28px] font-bold leading-[38.08px] tracking-[-0.025em] text-[#0B1F22] sm:text-[34px]">
                Current sourcing notices
              </h2>

              <div className="pt-[18px]">
                <div className="flex flex-col items-center gap-[10px] rounded-[18px] border-[1.6px] border-dashed border-[#CDE6E2] bg-[#EEFAF8] px-[24px] py-[40px] text-center">
                  <Image
                    src="/supplier/icon-notices-empty.svg"
                    alt=""
                    width={44}
                    height={44}
                  />
                  <h3 className="font-plus-jakarta text-[20px] font-bold text-[#0B1F22]">
                    No public opportunities listed
                  </h3>
                  <p className="max-w-[380px] font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                    Zoiko Tech isn’t publishing any tenders or sourcing notices
                    right now. Approved notices will appear here when available.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="relative min-h-[280px] lg:min-h-[704.86px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/supplier/notices-warehouse.webp"
                alt="Organized warehouse aisle"
                fill
                sizes="(max-width: 1024px) 100vw, 529px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-photo visual banner strip (#1649:6521) */}
      <section className="w-full overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[434.08fr_333.93fr_333.91fr_341fr]">
          {visualStripItems.map((item) => (
            <figure
              key={item.eyebrow}
              className="relative h-[240px] w-full overflow-hidden sm:h-[280px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
                }}
              />
              <figcaption className="absolute inset-x-[20px] bottom-[20px] z-10">
                <span className="block font-poppins text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                  {item.eyebrow}
                </span>
                <span className="block font-poppins text-[14.5px] font-normal leading-[23.92px] text-white">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
