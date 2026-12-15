import Image from "next/image";

const steps = [
  {
    icon: "/about-zoiko-tech/icon-operates-1.svg",
    title: "Shared foundations",
    description: (
      <>
        Common infrastructure and services that every domain
        <br className="hidden lg:block" /> can build on.
      </>
    ),
  },
  {
    icon: "/about-zoiko-tech/icon-operates-2.svg",
    title: "Governed technology",
    description: (
      <>
        Security, privacy and responsible-AI considerations built
        <br className="hidden lg:block" /> into how technology is designed.
      </>
    ),
  },
  {
    icon: "/about-zoiko-tech/icon-operates-3.svg",
    title: "Interoperable platforms",
    description: (
      <>
        Platforms designed to connect with each other and with
        <br className="hidden lg:block" /> the systems organizations already use.
      </>
    ),
  },
  {
    icon: "/about-zoiko-tech/icon-operates-4.svg",
    title: "Domain applications",
    description: (
      <>
        Products shaped around specific needs in AI,
        <br className="hidden lg:block" /> communications, finance and industry.
      </>
    ),
  },
];

export default function HowWeOperate() {
  return (
    <section
      id="how-we-operate"
      className="relative w-full overflow-hidden bg-[#03292C] py-[50px]"
    >
      {/* Mask vertical stripe overlay */}
      <img
        src="/about-zoiko-tech/operates-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 sm:px-[32px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:min-h-[795.63px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-[56px]">
          {/* Left column */}
          <div className="flex flex-col gap-[44px]">
            <div className="flex flex-col gap-[12px]">
              <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
                How Zoiko Tech operates
              </span>

              <h2 className="relative z-20 font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] lg:w-[933px]">
                Platforms should work together, not become
                <br className="hidden lg:block" /> another collection of silos.
              </h2>

              <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[1.65] text-[#A9C4C2]">
                Zoiko Tech’s approach moves from shared foundations to the
                <br className="hidden lg:block" /> applications people use.
              </p>
            </div>

            <ol className="flex flex-col gap-[14px]">
              {steps.map((step) => (
                <li
                  key={step.title}
                  className="flex min-h-[115.11px] items-center gap-[16px] rounded-[18px] border border-[#2FE0C8]/[0.22] bg-white/[0.04] px-[23px] py-[20px]"
                >
                  <div className="relative flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[14px] bg-[#2FE0C8]/[0.12]">
                    <Image
                      src={step.icon}
                      alt=""
                      width={26}
                      height={26}
                      className="shrink-0"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -right-[8px] -top-[8px] h-[24px] w-[24px] rounded-full bg-[#2FE0C8]"
                    />
                  </div>

                  <div className="flex flex-col gap-[2.96px]">
                    <h3 className="font-plus-jakarta text-[19px] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                      {step.title}
                    </h3>
                    <p className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#A9C4C2]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Right column: Isometric layered stack */}
          <div className="flex justify-center lg:self-end lg:justify-start">
            <Image
              src="/about-zoiko-tech/operates-stack.webp"
              alt="Isometric layered architecture diagram from Shared foundations to Domain applications"
              width={628}
              height={566}
              sizes="(min-width: 1024px) 628px, 100vw"
              className="h-auto w-full max-w-[628px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
