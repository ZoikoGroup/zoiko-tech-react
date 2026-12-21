import Image from "next/image";

const zoikoManages = [
  {
    text: "Security of the platform and underlying infrastructure",
    icon: "/security/sec-sr-m1.svg",
  },
  {
    text: "Secure development of product features",
    icon: "/security/sec-sr-m2.svg",
  },
  {
    text: "Monitoring and response for the service",
    icon: "/security/sec-sr-m3.svg",
  },
] as const;

const customerConfigures = [
  {
    text: "Who in your organization has access, and at what level",
    icon: "/security/sec-sr-c1.svg",
  },
  {
    text: "Strong sign-in settings for your users",
    icon: "/security/sec-sr-c2.svg",
  },
  {
    text: "What data you choose to bring into the service",
    icon: "/security/sec-sr-c3.svg",
  },
] as const;

export function SharedResponsibilitySection() {
  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1731:12438) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              SHARED RESPONSIBILITY
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Security is a partnership
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            A typical split for cloud software. The exact responsibilities for
            each product will be defined in its published record.
          </p>
        </div>

        {/* Two Responsibility Cards (#1731:12447) */}
        <div className="mt-[44px] grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Card 1: What Zoiko Tech manages */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white">
            <div
              className="relative h-[150px] w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/security/sec-pillar-res.webp"
                alt="Data center infrastructure"
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(1, 34, 38, 0) 0%, rgba(1, 34, 38, 0.85) 100%)",
                }}
              />
              <h3 className="absolute bottom-4 left-5 z-10 font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold text-white">
                What Zoiko Tech manages
              </h3>
            </div>

            <ul className="flex flex-col px-[22px] py-[18px]">
              {zoikoManages.map((item, idx) => (
                <li
                  key={item.text}
                  className={`flex items-center gap-[10px] py-[11px] ${
                    idx < zoikoManages.length - 1
                      ? "border-b-[0.8px] border-dashed border-[#D5E8E6]"
                      : ""
                  }`}
                >
                  <img
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: What customers configure */}
          <div className="flex flex-col overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white">
            <div
              className="relative h-[150px] w-full overflow-hidden"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/security/sec-shared-cust.webp"
                alt="Administrator configuring settings"
                fill
                sizes="(max-width: 1024px) 100vw, 576px"
                className="object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(1, 34, 38, 0) 0%, rgba(1, 34, 38, 0.85) 100%)",
                }}
              />
              <h3 className="absolute bottom-4 left-5 z-10 font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold text-white">
                What customers configure
              </h3>
            </div>

            <ul className="flex flex-col px-[22px] py-[18px]">
              {customerConfigures.map((item, idx) => (
                <li
                  key={item.text}
                  className={`flex items-center gap-[10px] py-[11px] ${
                    idx < customerConfigures.length - 1
                      ? "border-b-[0.8px] border-dashed border-[#D5E8E6]"
                      : ""
                  }`}
                >
                  <img
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Amber Disclaimer Banner (#1731:12505) */}
        <div className="mt-[22px] flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <img
            src="/security/sec-icon-amber-split.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#6B5216]">
            Illustrative split only — product-verified responsibilities will
            replace this once published.
          </p>
        </div>
      </div>
    </section>
  );
}
