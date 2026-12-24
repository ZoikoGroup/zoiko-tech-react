import Image from "next/image";
import Link from "next/link";

export default function TechSaasInteroperabilitySection() {
  return (
    <section
      id="interoperability"
      className="w-full py-[50px]"
      style={{
        backgroundColor: "#001415",
        backgroundImage: "url('/technology-saas-solutions/constellation-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Integration &amp; interoperability
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white xl:text-[42px] xl:leading-[47.04px]">
              Where responsibilities meet
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            Interface categories and boundaries. Specific APIs appear only in API &amp;
            SDK Docs once published.
          </p>
        </div>

        <div className="mt-[44px]">
          <Image
            src="/technology-saas-solutions/interoperability-diagram.svg"
            alt="Integration and interoperability responsibility boundaries diagram"
            width={1376}
            height={441}
            className="h-auto w-full"
          />
        </div>

        <div className="mt-[28px] grid grid-cols-1 gap-[16px] md:grid-cols-3">
          <div className="rounded-[16px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.03] p-[20px]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-bold leading-[26.4px] text-white">
              Interface categories
            </h3>
            <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
              APIs, events and file exchange — only where documented.
            </p>
          </div>

          <div className="rounded-[16px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.03] p-[20px]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-bold leading-[26.4px] text-white">
              Assumptions
            </h3>
            <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
              You provide access to the systems involved and own their data.
            </p>
          </div>

          <div className="rounded-[16px] border-[0.8px] border-[#2FE0C8]/[0.22] bg-white/[0.03] p-[20px]">
            <h3 className="font-[family-name:var(--font-poppins)] text-[16px] font-bold leading-[26.4px] text-white">
              Documentation
            </h3>
            <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
              Published references live in{" "}
              <Link
                href="/api-sdk-docs"
                className="font-semibold text-[#2FE0C8] hover:underline"
              >
                API &amp; SDK Docs
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
