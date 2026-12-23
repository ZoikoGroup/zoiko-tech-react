import Image from "next/image";

const processSteps = [
  {
    step: "1",
    title: "Select route",
    description: "Choose the path that fits your organization.",
    image: "/partners/step-select-route.webp",
  },
  {
    step: "2",
    title: "Share basic details",
    description: "Only what’s needed for a first conversation.",
    image: "/partners/step-share-details.webp",
  },
  {
    step: "3",
    title: "Receive confirmation",
    description: "With a reference, once intake is live.",
    image: "/partners/step-confirmation.webp",
  },
  {
    step: "4",
    title: "Team reviews",
    description: "The relevant team considers fit.",
    image: "/partners/step-team-reviews.webp",
  },
] as const;

export function HowInquiriesWorkSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#001415] py-[50px]">
      {/* Textured Dark Pattern Background (#1722:6462) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/partners/process-pattern-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Top Two-Column Header (#1722:6464) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              HOW INQUIRIES WORK
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Four simple steps
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#A9C4C2] lg:self-end">
            No guaranteed time frame is promised. A real confirmation is shown
            only when an inquiry is actually received.
          </p>
        </div>

        {/* Four Step Cards (#1722:6473) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="flex min-h-[263.95px] flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.04]"
            >
              <div
                className="relative h-[150px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                  className="object-cover"
                />
                <span className="absolute left-[14px] top-[14px] flex h-[38px] w-[38px] items-center justify-center rounded-full bg-[#2FE0C8] font-[family-name:var(--font-poppins)] text-[14px] font-bold text-[#001415]">
                  {item.step}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-white">
                  {item.title}
                </h3>
                <p className="pt-[6px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#A9C4C2]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
