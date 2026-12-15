const FOUNDATIONS = [
  {
    icon: "/technology-strategy/icon-foundation-reusable.svg",
    title: "Reusable services",
    description: (
      <>
        Common services teams can
        <br className="hidden lg:block" /> build on instead of rebuilding.
      </>
    ),
  },
  {
    icon: "/technology-strategy/icon-foundation-design.svg",
    title: "Design principles",
    description: (
      <>
        Shared rules for how systems
        <br className="hidden lg:block" /> are designed and evolve.
      </>
    ),
  },
  {
    icon: "/technology-strategy/icon-foundation-interop.svg",
    title: "Interoperability",
    description: (
      <>
        Platforms designed to connect
        <br className="hidden lg:block" /> with each other and existing
        <br className="hidden lg:block" /> systems.
      </>
    ),
  },
  {
    icon: "/technology-strategy/icon-foundation-boundaries.svg",
    title: "Platform boundaries",
    description: (
      <>
        Clear lines for what each
        <br className="hidden lg:block" /> platform owns and exposes.
      </>
    ),
  },
];

export default function SharedFoundationsSection() {
  return (
    <section
      id="shared-foundations"
      className="w-full bg-[#EEFAF8] py-[50px] scroll-mt-[150px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col gap-[44px]">
        <div className="max-w-[760px] flex flex-col gap-[12px]">
          <p className="font-poppins text-[17px] font-semibold uppercase leading-[17px] tracking-[0.18em] text-[#51666A]">
            Shared foundations
          </p>
          <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47px]">
            Built once. Used everywhere it fits.
          </h2>
          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#51666A] lg:whitespace-nowrap">
            Common capabilities that platforms can reuse — applied where they
            fit, not claimed as
            <br className="hidden lg:block" /> universal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {FOUNDATIONS.map((item) => (
            <article
              key={item.title}
              className="relative flex flex-col gap-[6.9px] overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white p-[26px] pb-[34px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.1)]"
            >
              {/* Top-right mint radial highlight */}
              <div
                className="pointer-events-none absolute -right-[24px] -top-[29px] h-[110px] w-[110px]"
                style={{
                  background:
                    "radial-gradient(circle 55px at 50% 50%, rgba(47, 224, 200, 0.25) 0%, rgba(47, 224, 200, 0) 100%)",
                }}
              />

              <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] bg-[#012226]">
                <img
                  src={item.icon}
                  alt=""
                  width={24}
                  height={24}
                  className="shrink-0"
                />
              </div>

              <h3 className="pt-[8.1px] font-plus-jakarta text-[19px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                {item.title}
              </h3>

              <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A] lg:tracking-[-0.01em]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
