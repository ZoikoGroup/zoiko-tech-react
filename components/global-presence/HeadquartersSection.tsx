import Image from "next/image";

interface HeadquartersCard {
  id: string;
  eyebrow: string;
  entity: string;
  cityLabel: string;
  code: string;
  countryCode: string;
  image: string;
  imageAlt: string;
  addressLines: string[];
  localTime: string;
  localDate: string;
  showMiddleDot?: boolean;
  directionsHref: string;
  tiltClass: string;
}

const HEADQUARTERS: HeadquartersCard[] = [
  {
    id: "sac",
    eyebrow: "Global Headquarters",
    entity: "Zoiko Tech Inc.",
    cityLabel: "Sacramento",
    code: "SAC",
    countryCode: "USA",
    image: "/global-presence/hq-sacramento.webp",
    imageAlt: "Zoiko Tech Global Headquarters interior corridor in Sacramento",
    addressLines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95851",
      "United States",
    ],
    localTime: "08:25 PM",
    localDate: "Tue, Dec 15",
    showMiddleDot: false,
    directionsHref:
      "https://www.google.com/maps/search/?api=1&query=1401+21st+Street+Suite+R+Sacramento+CA+95811",
    tiltClass: "lg:-rotate-[1.1deg] hover:rotate-0",
  },
  {
    id: "ldn",
    eyebrow: "European Headquarters",
    entity: "Zoiko Tech",
    cityLabel: "London",
    code: "LDN",
    countryCode: "UK",
    image: "/global-presence/hq-london.webp",
    imageAlt: "Aerial view of London skyline and River Thames",
    addressLines: [
      "167–169 Great Portland Street, 5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
    localTime: "04:25 AM",
    localDate: "Wed, Dec 16",
    showMiddleDot: true,
    directionsHref:
      "https://www.google.com/maps/search/?api=1&query=167-169+Great+Portland+Street+London+W1W+5PF+UK",
    tiltClass: "lg:rotate-[1deg] hover:rotate-0",
  },
];

export default function HeadquartersSection() {
  return (
    <section
      id="headquarters"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(14, 124, 113, 0.05) 3%, rgba(14, 124, 113, 0) 3%), linear-gradient(90deg, rgba(14, 124, 113, 0.05) 3%, rgba(14, 124, 113, 0) 3%), #F6FBFA",
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[48px] px-6 sm:px-[32px]">
        {/* Section header with A */}
        <div className="flex items-start gap-[18px] sm:gap-[24px]">
          <div className="w-[72px] shrink-0 sm:w-[120px]">
            <span
              aria-hidden="true"
              className="block font-plus-jakarta text-[72px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#1E6E73] sm:text-[96px]"
            >
              A
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <span className="font-poppins text-[12px] font-semibold uppercase leading-none tracking-[0.24em] text-[#51666A]">
              Verified headquarters
            </span>
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[44px]">
              Two addresses. Both verified.
            </h2>
            <p className="max-w-[700px] pt-[5px] font-poppins text-[16px] font-normal leading-[28px] text-[#51666A] sm:text-[17px]">
              Postcards from our headquarters — with the current local time at
              each.
            </p>
          </div>
        </div>

        {/* Postcards */}
        <div className="flex flex-col items-center justify-center gap-[30.8px] px-0 lg:flex-row lg:px-[10px]">
          {HEADQUARTERS.map((hq) => (
            <article
              key={hq.id}
              className={`grid w-full max-w-[567.21px] grid-cols-1 overflow-hidden rounded-[6px] bg-white shadow-[0px_30px_60px_0px_rgba(1,34,38,0.14),0px_2px_0px_0px_#E3EEEC] transition-transform duration-300 sm:min-h-[373.73px] sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] ${hq.tiltClass}`}
            >
              {/* Photo half */}
              <div
                className="relative min-h-[250px] w-full sm:h-full"
                style={{
                  background:
                    "linear-gradient(140deg, rgba(6, 50, 53, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={hq.image}
                  alt={hq.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 256px, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0, 20, 21, 0) 50%, rgba(0, 20, 21, 0.65) 100%)",
                  }}
                />
                <span className="absolute bottom-[18px] left-[20px] z-10 font-plus-jakarta text-[28px] font-extrabold leading-none text-white [text-shadow:0px_2px_14px_rgba(0,0,0,0.4)]">
                  {hq.cityLabel}
                </span>
              </div>

              {/* Details half */}
              <div className="relative flex flex-col justify-between border-t-2 border-dashed border-[#D5E8E6] p-[24px] pb-[22px] sm:border-l-2 sm:border-t-0">
                <div>
                  {/* Eyebrow + Entity + Postal Stamp */}
                  <div className="flex min-h-[82px] items-start justify-between gap-[10px]">
                    <div className="min-w-0 sm:pr-[68px]">
                      <span className="block whitespace-nowrap font-poppins text-[11px] font-semibold uppercase leading-tight tracking-[0.18em] text-[#1E6E73]">
                        {hq.eyebrow}
                      </span>
                      <h3 className="mt-[4px] font-plus-jakarta text-[22px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                        {hq.entity}
                      </h3>
                    </div>

                    <div className="flex h-[81.7px] w-[68.07px] shrink-0 flex-col items-center justify-between rounded-[4px] border-2 border-dashed border-[#1E6E73] bg-[#EEFAF8] py-[10.5px] text-center sm:absolute sm:right-[16px] sm:top-[18px]">
                      <span className="font-plus-jakarta text-[16px] font-extrabold leading-none text-[#1E6E73]">
                        {hq.code}
                      </span>
                      <span className="font-poppins text-[8px] font-semibold uppercase tracking-[0.12em] text-[#1E6E73]">
                        {hq.countryCode}
                      </span>
                    </div>
                  </div>

                  {/* Ruled address lines */}
                  <address className="mt-[18px] font-poppins text-[15px] font-normal not-italic leading-[1.65] text-[#0B1F22]">
                    {hq.addressLines.map((line) => (
                      <div
                        key={line}
                        className="border-b border-[#DDE7E6] py-[8px]"
                      >
                        {line}
                      </div>
                    ))}
                  </address>
                </div>

                {/* Local time + Directions */}
                <div className="mt-[12px] flex flex-col gap-[14px]">
                  <div className="flex flex-wrap items-center gap-x-[7px] gap-y-[2px]">
                    <Image
                      src="/global-presence/icon-clock.svg"
                      alt=""
                      width={15}
                      height={15}
                      className="shrink-0"
                    />
                    <span className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                      Local time
                    </span>
                    <span className="font-plus-jakarta text-[15px] font-bold text-[#012226] tabular-nums">
                      {hq.localTime}
                    </span>
                    <span className="font-poppins text-[13px] font-normal leading-[1.65] text-[#51666A]">
                      {hq.showMiddleDot ? `· ${hq.localDate}` : hq.localDate}
                    </span>
                  </div>

                  <a
                    href={hq.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-[7px] font-poppins text-[15px] font-semibold leading-[1.65] text-[#1E6E73] transition-opacity hover:opacity-80"
                  >
                    <span>Get directions</span>
                    <Image
                      src="/global-presence/icon-arrow-right-teal.svg"
                      alt=""
                      width={16}
                      height={16}
                      className="shrink-0"
                    />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
