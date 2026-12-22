import Image from "next/image";
import Link from "next/link";

const products = [
  "Zoiko AI",
  "ZoikoNex",
  "ZoikoAssure",
  "ZoikoPay",
  "Zoiko Remit",
  "Zoiko Payroll",
  "Zoiko Billing",
  "ZoikoTime",
  "Zoiko Sema",
  "ZoikoVertex",
  "Zoiko Arc",
  "Zoiko Local",
] as const;

export function ProductCoverageSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#001415] py-[50px]">
      {/* Textured Dark Pattern Background (#1731:12244) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Image
          src="/security/sec-pattern-bg.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-100"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1731:12247) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              PRODUCT SECURITY
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Coverage by product
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#A9C4C2] lg:self-end">
            Product-specific security records will appear here once an approved
            registry exists. Until then, no product is shown as covered.
          </p>
        </div>

        {/* 12 Product Tiles (#1731:12256) */}
        <div className="mt-[44px] grid grid-cols-2 gap-[10px] sm:grid-cols-3 lg:grid-cols-6">
          {products.map((name) => (
            <div
              key={name}
              className="flex min-h-[74.85px] flex-col rounded-[14px] border-[0.8px] border-[#2FE0C8]/20 bg-white/[0.04] p-[14px]"
            >
              <span className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-white">
                {name}
              </span>
              <span className="pt-1 font-[family-name:var(--font-poppins)] text-[11.5px] leading-[18.98px] text-[#8FB0AD]">
                Record not yet published
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Amber Notice (#1731:12330) */}
        <div className="mt-[22px] flex items-start gap-3 rounded-[12px] border-[0.8px] border-[#F2C978]/30 bg-[#F2C978]/[0.08] px-[18px] py-[14px]">
          <img
            src="/security/sec-icon-amber-warn.svg"
            alt=""
            width={18}
            height={18}
            className="mt-[2px] h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[21.7px] text-[#F2DDAE]">
            Building on Zoiko Tech? Security guidance for developers will be
            published with{" "}
            <Link
              href="/api-sdk-docs"
              className="font-semibold text-[#F2C978] hover:underline"
            >
              API &amp; SDK Docs
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
