import Image from "next/image";

const sdkLanguages = [
  { name: "JavaScript", image: "/api-sdk-docs/sdk-javascript.webp" },
  { name: "Python", image: "/api-sdk-docs/sdk-python.webp" },
  { name: "Java", image: "/api-sdk-docs/sdk-java.webp" },
  { name: ".NET", image: "/api-sdk-docs/sdk-dotnet.webp" },
  { name: "Go", image: "/api-sdk-docs/sdk-go.webp" },
] as const;

export function LanguageSdksSection() {
  return (
    <section
      id="sdks"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:8890) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              SDK REFERENCE
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Language SDKs
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Package identity, install, supported runtimes and releases appear
            only for published SDKs. None are published yet.
          </p>
        </div>

        {/* Five Language Cards (#1724:8899) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
          {sdkLanguages.map((sdk) => (
            <article
              key={sdk.name}
              className="flex min-h-[268.35px] flex-col overflow-hidden rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white"
            >
              <div
                className="relative h-[110px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={sdk.image}
                  alt={sdk.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 224px"
                  className="object-cover"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0.1) 0%, rgba(1, 34, 38, 0.8) 100%)",
                  }}
                />
                <h3 className="absolute bottom-[10px] left-[14px] z-10 font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold text-white">
                  {sdk.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col gap-[6px] px-4 py-[14px]">
                <dl className="flex flex-col">
                  {(["Package", "Runtime", "Latest"] as const).map((label) => (
                    <div
                      key={label}
                      className="flex h-[32.25px] items-center justify-between border-b-[0.8px] border-dashed border-[#D5E8E6]"
                    >
                      <dt className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#51666A]">
                        {label}
                      </dt>
                      <dd className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold leading-[21.45px] text-[#0B1F22]">
                        —
                      </dd>
                    </div>
                  ))}
                </dl>

                <span className="mt-auto inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#51666A]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                    NOT PUBLISHED
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Amber Disclaimer Banner (#1724:9033) */}
        <div className="mt-[22px] flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <img
            src="/api-sdk-docs/icon-banner-amber.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#6B5216]">
            Language tiles show the layout only. No SDK, package name or runtime
            support is claimed until it’s registered and published.
          </p>
        </div>
      </div>
    </section>
  );
}
