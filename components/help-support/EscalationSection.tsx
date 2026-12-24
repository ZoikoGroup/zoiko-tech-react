import Image from "next/image";
import Link from "next/link";

const whenToContact = [
  "A guide didn’t solve your issue",
  "Something isn’t working as expected and status shows no incident",
  "You have an account or billing question",
] as const;

const prepareReady = [
  "The platform and feature involved",
  "What you expected vs. what happened",
  "Any error message (never passwords or keys)",
] as const;

export function EscalationSection() {
  return (
    <section id="escalation" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] bg-[#012226] lg:min-h-[882px] lg:grid-cols-2">
          {/* Left Portrait Image (#1809:4527) */}
          <div
            className="relative min-h-[340px] w-full overflow-hidden lg:min-h-[882px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/help-support/hs-escalation.webp"
              alt="Support team member helping a customer"
              fill
              sizes="(max-width: 1024px) 100vw, 588px"
              className="scale-[1.045] object-cover"
            />
          </div>

          {/* Right Escalation Details (#1809:4529) */}
          <div className="flex flex-col justify-start p-7 sm:p-[44px]">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              Escalation
            </p>

            <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px] sm:leading-[38.08px]">
              When to contact support
            </h2>

            <p className="pt-[14px] font-[family-name:var(--font-poppins)] text-[16px] leading-[26.4px] text-[#C4D9D7]">
              If self-service guides and System Status haven’t answered your
              question, send a support request. No response time is promised on
              this page.
            </p>

            <h3 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold leading-[17.92px] tracking-[-0.025em] text-white">
              Contact support when…
            </h3>

            <ul className="flex flex-col gap-2 pt-[10px]">
              {whenToContact.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/help-support/hs-list-icon-1.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#C4D9D7]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="pt-[18px] font-[family-name:var(--font-plus-jakarta)] text-[16px] font-bold leading-[17.92px] tracking-[-0.025em] text-white">
              It helps to have ready
            </h3>

            <ul className="flex flex-col gap-2 pt-[10px]">
              {prepareReady.map((item) => (
                <li key={item} className="flex items-start gap-[10px]">
                  <Image
                    src="/help-support/hs-list-icon-2.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="mt-[3px] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#C4D9D7]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-6">
              <Link
                href="/contact-us"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:bg-[#5cead6]"
              >
                <span>Go to Contact Support</span>
                <Image
                  src="/help-support/hs-arrow-right-17-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
