import Link from "next/link";

export function EligibilitySection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Top Two-Column Header (#1722:6356) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              INQUIRY ELIGIBILITY
            </p>
            <h2 className="mt-[3px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Is this the right place?
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            A quick guide to help your inquiry reach the right team the first
            time.
          </p>
        </div>

        {/* Three Eligibility Cards (#1722:6365) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[20px] lg:grid-cols-3">
          {/* Card 1: Who should inquire */}
          <div className="flex flex-col rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[28px]">
            <div className="flex items-center gap-[10px]">
              <img
                src="/partners/icon-elig-who.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22]">
                Who should inquire
              </h3>
            </div>

            <ul className="mt-[14px] flex flex-col gap-[10px]">
              {[
                "Organizations exploring co-selling or solution collaboration",
                "Businesses with a partnership idea that doesn’t fit the other routes",
                "Teams able to share basic organization details",
              ].map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <img
                    src="/partners/icon-elig-item-who.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] h-[17px] w-[17px] shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: What you'll be asked */}
          <div className="flex flex-col rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[28px]">
            <div className="flex items-center gap-[10px]">
              <img
                src="/partners/icon-elig-asked.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22]">
                What you’ll be asked
              </h3>
            </div>

            <ul className="mt-[14px] flex flex-col gap-[10px]">
              {[
                "Organization and your name",
                "Business email and country",
                "Type of partnership interest",
                "A short, non-confidential summary (optional)",
              ].map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <img
                    src="/partners/icon-elig-item-asked.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] h-[17px] w-[17px] shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 3: Not for this page */}
          <div className="flex flex-col rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white p-[28px]">
            <div className="flex items-center gap-[10px]">
              <img
                src="/partners/icon-elig-not.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5 shrink-0"
              />
              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold leading-[21.28px] tracking-[-0.025em] text-[#0B1F22]">
                Not for this page
              </h3>
            </div>

            <ul className="mt-[14px] flex flex-col gap-[10px]">
              <li className="flex items-start gap-[10px]">
                <img
                  src="/partners/icon-elig-item-not.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="mt-[3px] h-[17px] w-[17px] shrink-0"
                />
                <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                  Product support —{" "}
                  <Link
                    href="/global-support"
                    className="font-semibold text-[#1E6E73] underline"
                  >
                    Help & Support
                  </Link>
                </span>
              </li>
              <li className="flex items-start gap-[10px]">
                <img
                  src="/partners/icon-elig-item-not.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="mt-[3px] h-[17px] w-[17px] shrink-0"
                />
                <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                  Jobs —{" "}
                  <Link
                    href="/careers"
                    className="font-semibold text-[#1E6E73] underline"
                  >
                    Careers
                  </Link>
                </span>
              </li>
              <li className="flex items-start gap-[10px]">
                <img
                  src="/partners/icon-elig-item-not.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="mt-[3px] h-[17px] w-[17px] shrink-0"
                />
                <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                  Press —{" "}
                  <Link
                    href="/contact-us"
                    className="font-semibold text-[#1E6E73] underline"
                  >
                    Contact Us
                  </Link>
                </span>
              </li>
              <li className="flex items-start gap-[10px]">
                <img
                  src="/partners/icon-elig-item-not.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="mt-[3px] h-[17px] w-[17px] shrink-0"
                />
                <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                  Confidential, financial or customer data
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
