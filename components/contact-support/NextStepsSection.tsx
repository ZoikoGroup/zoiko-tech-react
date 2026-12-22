import Image from "next/image";

const nextSteps = [
  {
    number: "1",
    title: "Confirmation",
    description:
      "A case reference and received time — shown only after your request is actually saved.",
    badge: "When intake is live",
    image: "/contact-support/cs-next-1.webp",
  },
  {
    number: "2",
    title: "Review & routing",
    description:
      "Your request is matched to the right team by topic and platform.",
    badge: "Conditional",
    image: "/contact-support/cs-next-2.webp",
  },
  {
    number: "3",
    title: "Follow-up",
    description:
      "We may reply by email for more details. Keep your reference handy.",
    badge: "Conditional",
    image: "/contact-support/cs-next-3.webp",
  },
] as const;

export function NextStepsSection() {
  return (
    <section id="what-happens-next" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1809:5660) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              What happens next
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              After a request is received
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            How confirmation will work once intake is live. No turnaround time
            is promised.
          </p>
        </div>

        {/* 3 Circular Stage Cards (#1809:5672) */}
        <div className="relative mt-[44px] grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-[26px]">
          <div
            className="pointer-events-none absolute left-0 right-0 top-[110px] hidden h-[2px] bg-[#D5E8E6] opacity-50 md:block"
            aria-hidden="true"
          />

          {nextSteps.map((step) => (
            <article
              key={step.number}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="relative">
                <div
                  className="relative h-[220px] w-[220px] overflow-hidden rounded-full border-[5.6px] border-white shadow-[0_20px_40px_0_rgba(1,34,38,0.15)]"
                  style={{
                    background:
                      "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                  }}
                >
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
                <span className="absolute right-[21px] top-[21px] grid h-10 w-10 place-items-center rounded-full bg-[#2FE0C8] font-[family-name:var(--font-poppins)] text-[15px] font-bold text-[#001415] shadow-sm">
                  {step.number}
                </span>
              </div>

              <h3 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                {step.title}
              </h3>

              <p className="max-w-[300px] pt-[6px] font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
                {step.description}
              </p>

              <div className="pt-[10px]">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#8A5E00]">
                    {step.badge}
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
