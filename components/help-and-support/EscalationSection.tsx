import Link from "next/link";

const CHECKLIST = [
  "The product or platform you\u2019re using",
  "What you were trying to do, and what happened instead",
  "When it started, and any error message text",
  "Screenshots \u2014 with sensitive details hidden",
];

export default function EscalationSection() {
  return (
    <section className="bg-white pb-[56px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#D5E8E6] bg-white lg:grid-cols-[minmax(0,547fr)_minmax(0,629fr)]">
          {/* Left photo panel */}
          <div
            className="relative min-h-[300px] lg:min-h-[547px]"
            style={{
              background:
                "linear-gradient(152deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <img
              src="/help-and-support/escalation-specialist.webp"
              alt="Support specialist working at a desk"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right guidance panel */}
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
              Escalation
            </p>

            <h2 className="mt-2 font-plus-jakarta text-[28px] font-bold leading-[1.15em] tracking-[-0.02em] text-[#012226] sm:text-[34px] sm:leading-[38px]">
              When self-service isn&rsquo;t enough
            </h2>

            <p className="mt-3 font-poppins text-[15.5px] leading-[25px] text-[#51666A]">
              Contact Support if a guide doesn&rsquo;t solve your problem, or
              there&rsquo;s no guide for it. It helps to have ready:
            </p>

            <ol className="mt-5 space-y-3">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="h-[30px] w-[30px] shrink-0 rounded-full bg-[#DDF4F2]"
                  />
                  <span className="font-poppins text-[15px] leading-[23px] text-[#0B1F22]">
                    {item}
                  </span>
                </li>
              ))}
            </ol>

            <div className="mt-5 rounded-[12px] bg-[#EEFAF8] px-4 py-3.5">
              <p className="font-poppins text-[14px] leading-[23.09px] text-[#51666A]">
                Never include passwords, one-time codes, payment details or API
                secrets. We don&rsquo;t publish response times on this page.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/company-contact-us"
                className="inline-flex h-[48px] items-center justify-center gap-2.5 rounded-[10px] bg-[#1E6E73] px-6 font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#16575b]"
              >
                <span>Go to Contact Support</span>
                <img
                  src="/help-and-support/icon-arrow-white.svg"
                  alt=""
                  width={17}
                  height={17}
                />
              </Link>

              <Link
                href="/status-dashboard"
                className="inline-flex h-[48px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-6 font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
              >
                Check System Status
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
