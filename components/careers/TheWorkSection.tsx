import Image from "next/image";
import Link from "next/link";

const DECISION_PRINCIPLES = [
  { label: "Accountability", summary: "A named owner for every decision" },
  { label: "Evidence", summary: "Claims backed by records" },
  { label: "Proportionality", summary: "Controls that match risk" },
  { label: "Human responsibility", summary: "People own outcomes" },
  { label: "Legal & ethical limits", summary: "Within law and our commitments" },
];

export default function TheWorkSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="border-t border-[#D5E8E6] py-[50px] flex flex-col gap-10 lg:flex-row lg:gap-[56px]">
          {/* Left numbered column */}
          <div className="w-full lg:w-[300px] lg:shrink-0 flex flex-col gap-[10px]">
            <img
              src="/careers/num-01.svg"
              alt="01"
              width={116}
              height={97}
              className="shrink-0"
            />
            <h2 className="pt-[11.39px] font-plus-jakarta text-[34px] font-bold leading-[38px] tracking-[-0.025em] text-[#0B1F22]">
              The work
            </h2>
            <p className="font-poppins text-[15.5px] font-normal leading-[25.58px] text-[#51666A]">
              Approved context about our
              <br className="hidden lg:block" /> technology and how we decide —
              no
              <br className="hidden lg:block" /> confidential project details.
            </p>
          </div>

          {/* Right content */}
          <div className="min-w-0 flex-1 flex flex-col gap-[9.5px]">
            <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-[minmax(0,1.10fr)_minmax(0,0.90fr)]">
              <div
                className="relative h-[380px] sm:h-[547.23px] w-full overflow-hidden rounded-[24px]"
                style={{
                  background:
                    "linear-gradient(144deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src="/careers/domain-ai.webp"
                  alt="Abstract visual of artificial intelligence"
                  fill
                  sizes="(min-width: 1024px) 440px, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col gap-[9.1px] pt-1">
                <h3 className="font-plus-jakarta text-[24px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                  Six connected domains
                </h3>
                <p className="font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A]">
                  AI, digital infrastructure, enterprise
                  <br className="hidden xl:block" /> platforms, communications,
                  financial
                  <br className="hidden xl:block" /> technology and industry
                  systems — built on
                  <br className="hidden xl:block" /> shared foundations.
                </p>
                <Link
                  href="/technology-strategy"
                  className="inline-flex w-fit items-center gap-[8px] pt-[3.9px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
                >
                  <span>Technology Strategy</span>
                  <img
                    src="/careers/icon-arrow-right-teal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="shrink-0"
                  />
                </Link>
              </div>
            </div>

            {/* Decision principles rows */}
            <ol className="flex flex-col pt-[18.5px]">
              {DECISION_PRINCIPLES.map((item) => (
                <li
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D5E8E6] pt-[15.04px] pb-[16px]"
                >
                  <span className="font-plus-jakarta text-[19px] font-bold text-[#0B1F22]">
                    {item.label}
                  </span>
                  <span className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A] sm:text-right">
                    {item.summary}
                  </span>
                </li>
              ))}
            </ol>

            <p className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
              From Zoiko Tech’s published decision principles —{" "}
              <Link
                href="/leadership-and-governance"
                className="font-semibold text-[#1E6E73] hover:underline"
              >
                Leadership &amp; Governance
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
