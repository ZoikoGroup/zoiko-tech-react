import Image from "next/image";
import Link from "next/link";

const platforms = [
  { name: "Zoiko AI", href: "/agentic-systems" },
  { name: "ZoikoNex", href: "/zoiko-nex" },
  { name: "ZoikoAssure", href: "/zoiko-assure" },
  { name: "ZoikoPay", href: "/zoiko-pay" },
  { name: "Zoiko Remit", href: "/contact-us" },
  { name: "Zoiko Payroll", href: "/contact-us" },
  { name: "Zoiko Billing", href: "/contact-us" },
  { name: "ZoikoTime", href: "/zoiko-time" },
  { name: "Zoiko Sema", href: "/contact-us" },
  { name: "ZoikoVertex", href: "/contact-us" },
  { name: "Zoiko Arc", href: "/contact-us" },
  { name: "Zoiko Local", href: "/contact-us" },
] as const;

export function PlatformsSection() {
  return (
    <section
      id="browse-platform"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1809:4290) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Browse by platform
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Help for each platform
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Public help guides appear here once they’re published. Until then,
            Contact Support can route your question.
          </p>
        </div>

        {/* 12 Platform Tiles Grid (#1809:4299) */}
        <div className="mt-[44px] grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {platforms.map((platform) => (
            <Link
              key={platform.name}
              href={platform.href}
              className="group flex items-center justify-between rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white px-[18px] py-4 transition hover:border-[#A8DDD6]"
            >
              <div>
                <p className="font-[family-name:var(--font-plus-jakarta)] text-[15.5px] font-bold text-[#0B1F22]">
                  {platform.name}
                </p>
                <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[26.4px] text-[#51666A]">
                  No public guides yet
                </p>
              </div>
              <Image
                src="/help-support/hs-platform-arrow.svg"
                alt=""
                width={18}
                height={20}
                className="shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
