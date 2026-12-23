const FACTS_ROWS = [
  {
    term: "Description",
    value:
      "A California-headquartered global technology innovator delivering enterprise SaaS, AI-powered platforms and intelligent infrastructure for businesses and governments.",
  },
  {
    term: "Legal entity",
    value: "Zoiko Tech Inc., a Zoiko Group company",
  },
  {
    term: "Global HQ",
    value: "Sacramento, California, United States",
  },
  {
    term: "European HQ",
    value: "London, United Kingdom",
  },
  {
    term: "Tagline",
    value: "Engineering Intelligence \u00b7 Powering Possibilities",
  },
];

export default function CompanyFactsSection() {
  return (
    <section
      id="company-facts"
      className="scroll-mt-40 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Company facts
            </p>

            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              The short version
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Approved company description, as published across the Zoiko Tech
            site.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#D5E8E6] bg-white lg:grid-cols-[minmax(0,756fr)_minmax(0,618fr)]">
          {/* Left Definition List */}
          <div className="flex flex-col justify-between p-6 sm:p-9">
            <dl className="divide-y divide-dashed divide-[#D5E8E6]">
              {FACTS_ROWS.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-1 gap-1.5 py-3.5 first:pt-1 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="font-poppins text-[13.5px] font-semibold text-[#17585C]">
                    {row.term}
                  </dt>
                  <dd className="font-poppins text-[15px] leading-[24.75px] text-[#0B1F22]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-4 flex items-start gap-2 pt-2 sm:items-center">
              <img
                src="/press-and-media/icon-info-teal.svg"
                alt=""
                width={16}
                height={16}
                className="mt-0.5 shrink-0 sm:mt-0"
              />
              <p className="font-poppins text-[13px] leading-[21.45px] text-[#51666A]">
                Fact sheet last reviewed: pending. Spotted an error? Tell us via
                the{" "}
                <a
                  href="#interview-request"
                  className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
                >
                  media request form
                </a>
                .
              </p>
            </div>
          </div>

          {/* Right Office Building Image */}
          <div className="relative min-h-[260px] lg:min-h-[425px]">
            <img
              src="/press-and-media/facts-office.webp"
              alt="Office building exterior"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
