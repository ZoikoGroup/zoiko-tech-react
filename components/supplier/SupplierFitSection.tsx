import Image from "next/image";

const supplierCategories = [
  {
    title: "Software & technology",
    description: "Tools, licenses and technical services.",
    image: "/supplier/cat-software.webp",
    icon: "/supplier/icon-cat-software.svg",
  },
  {
    title: "Cloud & infrastructure",
    description: "Hosting, networks and data-center services.",
    image: "/supplier/cat-cloud.webp",
    icon: "/supplier/icon-cat-cloud.svg",
  },
  {
    title: "Professional services",
    description: "Advisory, legal, audit and consulting.",
    image: "/supplier/cat-professional.webp",
    icon: "/supplier/icon-cat-professional.svg",
  },
  {
    title: "Hardware & equipment",
    description: "Devices, peripherals and accessories.",
    image: "/supplier/cat-hardware.webp",
    icon: "/supplier/icon-cat-hardware.svg",
  },
  {
    title: "Marketing & creative",
    description: "Design, content, events and media.",
    image: "/supplier/cat-marketing.webp",
    icon: "/supplier/icon-cat-marketing.svg",
  },
  {
    title: "Facilities & operations",
    description: "Workplace services and logistics.",
    image: "/supplier/cat-facilities.webp",
    icon: "/supplier/icon-cat-facilities.svg",
  },
] as const;

export function SupplierFitSection() {
  return (
    <section id="supplier-categories" className="w-full scroll-mt-24 bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Supplier fit
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              What Zoiko Tech may source
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Plain-language categories to help you self-identify. Each one is
            pending approval in the supplier registry — listing a category
            doesn’t mean a need is open.
          </p>
        </div>

        {/* 3x2 category cards (#1649:5569) */}
        <div className="grid grid-cols-1 gap-[20px] pt-[44px] md:grid-cols-2 xl:grid-cols-3">
          {supplierCategories.map((cat) => (
            <article
              key={cat.title}
              className="grid min-h-[171.6px] grid-cols-[116px_minmax(0,1fr)] overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white sm:grid-cols-[140px_minmax(0,1fr)]"
            >
              <div
                className="relative h-full min-h-[170px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
                <div className="absolute left-[12px] top-[12px] flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-white/95">
                  <Image src={cat.icon} alt="" width={20} height={20} />
                </div>
              </div>

              <div className="flex flex-col gap-[8px] px-[20px] py-[18px]">
                <h3 className="font-plus-jakarta text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                  {cat.title}
                </h3>
                <p className="font-poppins text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                  {cat.description}
                </p>

                <div className="mt-auto pt-[4px]">
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px] font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                    <span className="h-[6px] w-[6px] rounded-full bg-[#8A5E00]" />
                    Pending approval
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Amber disclaimer notice (#1649:5669) */}
        <div className="mt-[22px] flex items-start gap-[12px] rounded-[12px] border border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <Image
            src="/supplier/icon-info-amber.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] shrink-0"
          />
          <p className="font-poppins text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
            Categories are illustrative until confirmed by Procurement.
            Unsupported categories will be removed rather than shown as open.
          </p>
        </div>
      </div>
    </section>
  );
}
