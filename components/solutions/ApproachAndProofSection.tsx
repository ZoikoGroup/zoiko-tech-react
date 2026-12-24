import Image from "next/image";
import Link from "next/link";

const APPROACH_CARDS = [
  {
    title: "Problem first",
    description:
      "Solutions are organized around business needs, not product names.",
    icon: "/solutions/sol-why-1.svg",
  },
  {
    title: "One platform portfolio",
    description:
      "Areas draw on Zoiko Tech’s wider platform portfolio where it fits.",
    icon: "/solutions/sol-why-2.svg",
  },
  {
    title: "Governed claims",
    description:
      "Every capability and outcome claim needs an owner, scope and approval.",
    icon: "/solutions/sol-why-3.svg",
  },
] as const;

const EVAL_STEPS = [
  {
    step: "Step 01",
    title: "Explore",
    description: "Browse solution areas and challenges.",
    image: "/solutions/sol-eval-1.webp",
  },
  {
    step: "Step 02",
    title: "Assess fit",
    description: "Compare your requirements with each area’s scope.",
    image: "/solutions/sol-eval-2.webp",
  },
  {
    step: "Step 03",
    title: "Contact",
    description: "Discuss your needs with our team.",
    image: "/solutions/sol-eval-3.webp",
  },
] as const;

export function ApproachAndProofSection() {
  return (
    <>
      {/* 4. Why Zoiko Tech Section (#1825:4634) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Why Zoiko Tech
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                How we approach solutions
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Our approach, not performance claims. Specific outcomes are shown
              only with approved evidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] pt-[44px] md:grid-cols-3">
            {APPROACH_CARDS.map((card) => (
              <article
                key={card.title}
                className="relative min-h-[247.85px] overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white p-[30.8px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
              >
                {/* Decorative corner circle (#1825:4591) */}
                <span
                  className="pointer-events-none absolute -bottom-[39px] -right-[39px] h-[140px] w-[140px] rounded-full bg-[#DDF4F2]"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[14px] bg-[#012226]">
                      <Image
                        src={card.icon}
                        alt=""
                        width={20}
                        height={20}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-[#0B1F22]">
                      {card.title}
                    </h3>

                    <p className="mt-[8px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                      {card.description}
                    </p>
                  </div>

                  <div className="mt-[16px]">
                    <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
                      <span className="h-[6px] w-[6px] rounded-full bg-[#17585C]" />
                      <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                        Approach
                      </span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Proof & Technology Section (#1825:4635) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Proof &amp; technology
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Evidence and the technology behind it
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              Case studies appear only with customer permission and dated
              outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[20px] pt-[44px] lg:grid-cols-2">
            {/* Left Empty State Card (#1825:4647) */}
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-[10px] rounded-[24px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-[40px] text-center">
              <Image
                src="/solutions/sol-proof-empty.svg"
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
              />
              <h3 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-[#0B1F22]">
                No case studies published yet
              </h3>
              <p className="max-w-[360px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                We’ll share customer stories once they’re approved, with
                permission and dated, measurable outcomes.
              </p>
            </div>

            {/* Right Technology Card (#1825:4656) */}
            <Link
              href="/technology-saas"
              className="group relative flex min-h-[300px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#012226]"
            >
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
                aria-hidden="true"
              />
              <Image
                src="/solutions/sol-proof-tech.webp"
                alt="The technology behind the solutions"
                fill
                sizes="(max-width: 1024px) 100vw, 578px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 0%, rgba(0, 20, 21, 0.92) 100%)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 p-[30px]">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#E6F6F3] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#17585C]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                    Technology
                  </span>
                </span>

                <h3 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[26px] sm:leading-[29.12px]">
                  The technology behind the solutions
                </h3>

                <p className="pt-[8px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#C4D9D7]">
                  See the technology themes, architecture approach and
                  governance practices.
                </p>

                <div className="mt-[14px] inline-flex items-center gap-[6px] font-[family-name:var(--font-poppins)] text-[16px] font-semibold leading-[26.4px] text-[#2FE0C8]">
                  <span>Explore Technology</span>
                  <Image
                    src="/solutions/sol-arrow-right-20-mint.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Evaluation Pathway Section (#1825:4729) */}
      <section className="w-full bg-white py-[50px]">
        <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-end lg:gap-[48px]">
            <div>
              <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[1.15] tracking-[0.18em] text-[#51666A]">
                Evaluation pathway
              </p>
              <h2 className="pt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
                Three steps to a good fit
              </h2>
            </div>

            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
              A simple path. No response time is promised.
            </p>
          </div>

          <div className="pt-[44px]">
            <ol className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-0">
              {EVAL_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className={`flex flex-col justify-between border-[0.8px] border-[#D5E8E6] bg-white p-[30px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] ${
                    idx === 0
                      ? "rounded-[24px] lg:rounded-l-[24px] lg:rounded-r-none"
                      : idx === 1
                        ? "rounded-[24px] lg:rounded-none lg:border-l-0"
                        : "rounded-[24px] lg:rounded-l-none lg:rounded-r-[24px] lg:border-l-0"
                  }`}
                >
                  <div>
                    <span className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1E6E73]">
                      {item.step}
                    </span>

                    <h3 className="pt-[8px] font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                      {item.title}
                    </h3>

                    <p className="pt-[8px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="relative mt-[16px] h-[140px] w-full overflow-hidden rounded-[16px]"
                    style={{
                      background:
                        "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 332px"
                      className="object-cover"
                    />
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
