import Image from "next/image";
import Link from "next/link";

const securityRules = [
  {
    text: "Store credentials in environment variables or a secrets manager — never in code.",
    icon: "/api-sdk-docs/icon-sec-1.svg",
  },
  {
    text: "Call APIs from your server, not from browsers or mobile apps.",
    icon: "/api-sdk-docs/icon-sec-2.svg",
  },
  {
    text: "Rotate credentials regularly and revoke any you suspect are exposed.",
    icon: "/api-sdk-docs/icon-sec-3.svg",
  },
  {
    text: "Send only the data a request needs; avoid personal data in logs.",
    icon: "/api-sdk-docs/icon-sec-4.svg",
  },
] as const;

export function SecuritySection() {
  return (
    <section
      id="security"
      className="w-full scroll-mt-24 bg-white py-[50px]"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] bg-[#012226] lg:grid-cols-[646.8px_minmax(0,1fr)] lg:min-h-[404.63px]">
          {/* Left Copy Column (#1724:9182) */}
          <div className="flex flex-col justify-center p-7 sm:p-[44px]">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              SECURITY
            </p>
            <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[34px] sm:leading-[38.08px]">
              Keep secrets secret
            </h2>

            <ul className="flex flex-col gap-3 pt-[18px]">
              {securityRules.map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <img
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="mt-[3px] h-5 w-5 shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[15px] leading-[24.75px] text-[#C4D9D7]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-6">
              <Link
                href="/security-identity-assurance"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#49ebd5]"
              >
                <span>Responsible Disclosure</span>
                <img
                  src="/api-sdk-docs/icon-arrow-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px] shrink-0"
                />
              </Link>
              <Link
                href="/trust-center"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Trust Center
              </Link>
            </div>
          </div>

          {/* Right Photo Column (#1724:9231) */}
          <div
            className="relative min-h-[260px] w-full lg:min-h-[404.63px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/api-sdk-docs/strip-security.webp"
              alt="Security operations screens"
              fill
              sizes="(max-width: 1024px) 100vw, 529px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
