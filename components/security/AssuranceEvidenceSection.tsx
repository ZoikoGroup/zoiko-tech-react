import Image from "next/image";
import Link from "next/link";

const evidenceCards = [
  {
    title: "Security policies",
    access: "PUBLIC SUMMARY",
    accessColor: "#17585C",
    description: "High-level statements of how security is governed.",
    image: "/security/sec-ev-policies.webp",
    icon: "/security/sec-ev-icon-policies.svg",
  },
  {
    title: "Certifications",
    access: "PUBLIC, WHEN VERIFIED",
    accessColor: "#17585C",
    description: "Shown only with a valid certificate, scope and expiry.",
    image: "/security/sec-ev-certs.webp",
    icon: "/security/sec-ev-icon-certs.svg",
  },
  {
    title: "Audit reports",
    access: "RESTRICTED ACCESS",
    accessColor: "#17585C",
    description: "Independent reports, shared under an agreement.",
    image: "/security/sec-ev-audits.webp",
    icon: "/security/sec-ev-icon-audits.svg",
  },
  {
    title: "Testing summaries",
    access: "RESTRICTED ACCESS",
    accessColor: "#17585C",
    description: "Summaries of independent security testing.",
    image: "/security/sec-ev-testing.webp",
    icon: "/security/sec-ev-icon-testing.svg",
  },
] as const;

export function AssuranceEvidenceSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1731:12346) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              ASSURANCE &amp; EVIDENCE
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              What can be verified
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Evidence is shown only when it exists, with its scope and date.
            Restricted documents would require authorized access.
          </p>
        </div>

        {/* Four Evidence Cards (#1731:12355) */}
        <div className="mt-[44px] grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {evidenceCards.map((card) => (
            <article
              key={card.title}
              className="flex min-h-[265.8px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              {/* Dark Teal Header with Right Stock Photo (#1731:12357) */}
              <div
                className="relative flex h-[120px] flex-col justify-between overflow-hidden p-5"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-[149px]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(1, 34, 38, 0.9) 0%, rgba(1, 34, 38, 0.25) 100%)",
                    }}
                  />
                </div>

                <img
                  src={card.icon}
                  alt=""
                  width={241}
                  height={38}
                  className="relative z-10 h-[38px] w-full max-w-[241px] object-contain object-left"
                />

                <h3 className="relative z-10 font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-white">
                  {card.title}
                </h3>
              </div>

              {/* Card Body (#1731:12366) */}
              <div className="flex flex-1 flex-col gap-[10px] p-[18px]">
                <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                  {card.access}
                </span>
                <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                  {card.description}
                </p>
                <div className="mt-auto">
                  <span className="inline-flex w-full items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#51666A]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                      NO PUBLIC RECORD
                    </span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Row (#1731:12426) */}
        <div className="flex flex-wrap items-center gap-[14px] pt-[22px]">
          <Link
            href="/contact-us"
            className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
          >
            <span>Request assurance documents</span>
            <img
              src="/security/sec-icon-arrow-white.svg"
              alt=""
              width={17}
              height={17}
              className="h-[17px] w-[17px] shrink-0"
            />
          </Link>
          <span className="font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
            Available only when a staffed review process exists.
          </span>
        </div>
      </div>
    </section>
  );
}
