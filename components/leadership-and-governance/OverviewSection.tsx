import Image from "next/image";

const verifiedItems = [
  <>
    Approved by Corporate and Legal before
    <br className="hidden lg:block" /> publishing
  </>,
  <>
    Each record carries effective and review
    <br className="hidden lg:block" /> dates
  </>,
  <>
    Out-of-date records are removed, not left
    <br className="hidden lg:block" /> live
  </>,
];

const notPublishedItems = [
  <>
    Unapproved names, titles or
    <br className="hidden lg:block" /> appointments
  </>,
  "Personal contact details",
  <>
    Internal committees not cleared for
    <br className="hidden lg:block" /> disclosure
  </>,
];

export default function OverviewSection() {
  return (
    <section id="overview" className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[44px] px-6 sm:px-[32px]">
        <div className="flex max-w-[760px] flex-col gap-[12px]">
          <span className="py-[1px] font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
            Overview
          </span>

          <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
            <span className="lg:whitespace-nowrap">
              What you’ll find here — and what you
            </span>
            <br className="hidden lg:block" /> won’t
          </h2>

          <p className="pt-[2px] font-poppins text-[17px] font-normal leading-[28px] text-[#51666A]">
            This page only shows information that has been approved for public
            release.
          </p>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#D5E8E6] bg-white lg:grid-cols-3">
          {/* Column 01 */}
          <div className="flex flex-col gap-[6.7px] px-[28px] py-[32px] lg:pb-[121.29px]">
            <span
              className="font-plus-jakarta text-[44px] font-extrabold leading-none text-transparent"
              style={{ WebkitTextStroke: "1.5px #1E6E73" }}
            >
              01
            </span>

            <h3 className="pt-[11.69px] font-plus-jakarta text-[21px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              What this page discloses
            </h3>

            <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#51666A]">
              Approved leadership roles, the governance
              <br className="hidden lg:block" /> model, technology oversight
              principles and
              <br className="hidden lg:block" /> published governance documents.
            </p>
          </div>

          {/* Column 02 */}
          <div className="flex flex-col gap-[12px] border-t border-[#D5E8E6] px-[28px] py-[32px] lg:border-l lg:border-t-0">
            <span
              className="font-plus-jakarta text-[44px] font-extrabold leading-none text-transparent"
              style={{ WebkitTextStroke: "1.5px #1E6E73" }}
            >
              02
            </span>

            <h3 className="pt-[6.39px] font-plus-jakarta text-[21px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              How information is verified
            </h3>

            <ul className="flex flex-col gap-[8px]">
              {verifiedItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-[8px]">
                  <Image
                    src="/leadership-and-governance/icon-check-teal.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-[3px] shrink-0"
                  />
                  <span className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 */}
          <div className="flex flex-col gap-[12px] border-t border-[#D5E8E6] px-[28px] py-[32px] lg:border-l lg:border-t-0 lg:pb-[55.93px]">
            <span
              className="font-plus-jakarta text-[44px] font-extrabold leading-none text-transparent"
              style={{ WebkitTextStroke: "1.5px #1E6E73" }}
            >
              03
            </span>

            <h3 className="pt-[6.39px] font-plus-jakarta text-[21px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              What is intentionally not published
            </h3>

            <ul className="flex flex-col gap-[8px]">
              {notPublishedItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-[8px]">
                  <Image
                    src="/leadership-and-governance/icon-cross-muted.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="mt-[3px] shrink-0"
                  />
                  <span className="font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
