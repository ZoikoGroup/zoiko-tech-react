import Image from "next/image";

const responsibilities = [
  {
    title: "Compliance",
    description: "Follow applicable laws, export rules and agreed policies.",
    icon: "/resellers-channels/icon-trust-compliance.svg",
  },
  {
    title: "Brand",
    description: "Represent Zoiko Tech accurately and only as approved.",
    icon: "/resellers-channels/icon-trust-brand.svg",
  },
  {
    title: "Customer care",
    description: "Be clear with customers about who supports what.",
    icon: "/resellers-channels/icon-trust-care.svg",
  },
  {
    title: "Privacy & security",
    description: "Protect customer data and never share secrets casually.",
    icon: "/resellers-channels/icon-trust-privacy.svg",
  },
] as const;

export function SharedResponsibilitiesSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Shared responsibilities
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Trust works both ways
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            High-level expectations any channel relationship would build on.
            Specific obligations live in the agreement.
          </p>
        </div>

        {/* 2x2 responsibility cards + right tall image card */}
        <div className="grid grid-cols-1 gap-[24px] pt-[44px] lg:grid-cols-[minmax(0,624.8fr)_minmax(0,511.2fr)] lg:gap-[40px]">
          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
            {responsibilities.map((item) => (
              <div
                key={item.title}
                className="flex min-h-[202px] flex-col rounded-[20px] border border-[#D5E8E6] bg-white p-[24px]"
              >
                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#DDF4F2]">
                  <Image src={item.icon} alt="" width={20} height={20} />
                </div>

                <h3 className="pt-[14px] font-plus-jakarta text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                  {item.title}
                </h3>

                <p className="pt-[6px] font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right image card (#1649:4650) */}
          <div
            className="relative min-h-[340px] overflow-hidden rounded-[24px] lg:h-[420px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/resellers-channels/trust-colleagues.webp"
              alt="Colleagues collaborating"
              fill
              sizes="(max-width: 1024px) 100vw, 511px"
              className="object-cover"
            />

            <div className="absolute inset-x-[18px] bottom-[18px] rounded-[14px] bg-white/95 p-[16px]">
              <h3 className="font-plus-jakarta text-[16px] font-bold text-[#0B1F22]">
                Clarity for buyers
              </h3>
              <p className="pt-[4px] font-poppins text-[14px] font-normal leading-[23.1px] text-[#0B1F22]">
                Enterprise buyers should always know which organization is
                responsible for each part of their service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
