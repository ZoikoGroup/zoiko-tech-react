import Image from "next/image";
import Link from "next/link";

export default function TechSaasEvidenceSection() {
  return (
    <section id="evidence" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid min-h-[393.3px] grid-cols-1 overflow-hidden rounded-[26px] border-[0.8px] border-[#D5E8E6] bg-white lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] xl:grid-cols-[824.64px_549.76px]">
          <div className="flex flex-col justify-center p-7 sm:p-[40px]">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#1E6E73]">
              Proof &amp; validation
            </p>

            <h2 className="mt-[10px] font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[34px] sm:leading-[38.08px]">
              Evidence coming soon
            </h2>

            <p className="mt-[10px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#51666A]">
              Case studies, technical guides and architecture briefs will appear here
              with source, date, context and limits — never generated or anonymous.
            </p>

            <div className="mt-[22px] flex items-center gap-[16px] rounded-[16px] border-[1.6px] border-dashed border-[#CDE6E2] bg-[#EEFAF8] p-[20px]">
              <Image
                src="/technology-saas-solutions/icon-evidence-doc.svg"
                alt=""
                width={32}
                height={32}
                className="h-[32px] w-[32px] shrink-0"
              />
              <p className="font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#0B1F22]">
                No validated evidence is published yet. Explore{" "}
                <Link
                  href="/resources"
                  className="font-semibold text-[#1E6E73] hover:underline"
                >
                  Resources
                </Link>{" "}
                as it grows.
              </p>
            </div>
          </div>

          <div
            className="relative min-h-[260px] w-full lg:min-h-[391.7px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src="/technology-saas-solutions/cap-saas-platforms.webp"
              alt="Analytics on a laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 550px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
