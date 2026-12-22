import Image from "next/image";

const metadataTags = [
  "Last reviewed: not yet published",
  "Scope: varies by product",
  "Certifications: none shown",
] as const;

export function OverviewSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border-[0.8px] border-[#D5E8E6] bg-white lg:grid-cols-[704.64px_minmax(0,1fr)] lg:min-h-[494.83px]">
          {/* Left Content (#1731:11972) */}
          <div className="flex flex-col p-6 sm:p-[44px]">
            <p className="font-[family-name:var(--font-poppins)] text-[16px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              SECURITY AT ZOIKO TECH
            </p>

            <h2 className="pt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0B1F22] sm:text-[36px] sm:leading-[40.32px]">
              Security is part of how we build, not a badge
            </h2>

            <p className="pt-[14px] font-[family-name:var(--font-poppins)] text-[16px] leading-[26.4px] text-[#51666A]">
              This page explains how Zoiko Tech approaches security across six
              domains, where product-specific information lives, and how to
              reach the right team. Every specific claim will carry its own
              scope, owner and review date once published.
            </p>

            {/* Metadata Pills (#1731:11982) */}
            <div className="flex flex-wrap gap-[10px] pt-5">
              {metadataTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex h-[39.05px] items-center rounded-[10px] border-[0.8px] border-[#D5E8E6] bg-[#EEFAF8] px-3 font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#0B1F22]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Bottom Disclaimer with Strikethroughs (#1731:11989) */}
            <p className="pt-5 font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#51666A]">
              You won’t see claims like{" "}
              <span className="text-[#B3412F] line-through">“unhackable”</span>,{" "}
              <span className="text-[#B3412F] line-through">“100% secure”</span>{" "}
              or{" "}
              <span className="text-[#B3412F] line-through">
                “fully compliant”
              </span>{" "}
              here — security doesn’t work that way.
            </p>
          </div>

          {/* Right Photo (#1731:11995) */}
          <div
            className="relative min-h-[280px] w-full lg:min-h-[493.23px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/security/sec-overview-lock.webp"
              alt="Digital lock representing data protection"
              fill
              sizes="(max-width: 1024px) 100vw, 470px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
