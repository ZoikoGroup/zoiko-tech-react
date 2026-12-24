import Image from "next/image";

export default function EcosystemArchitectureSection() {
  return (
    <section id="architecture" className="w-full bg-[#001415] py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Unified architecture
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white xl:text-[42px] xl:leading-[47.04px]">
              Five conceptual layers
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            A conceptual model of how the ecosystem is organized — not a
            verified runtime architecture.
          </p>
        </div>

        <div className="mt-[44px] rounded-[24px] border-[0.8px] border-[#2FE0C8]/25 bg-[#011417] p-4 sm:p-[24px]">
          <Image
            src="/platform-ecosystem/architecture-layers.svg"
            alt="Five conceptual layers of the Zoiko platform ecosystem"
            width={1327}
            height={619}
            className="h-auto w-full"
          />
        </div>

        <div className="mt-[20px] flex items-center gap-[12px] rounded-[12px] border-[0.8px] border-[#F2C978]/30 bg-[#F2C978]/[0.08] px-[18px] py-[14px]">
          <Image
            src="/platform-ecosystem/icon-notice-amber.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#F2DDAE]">
            Platforms working together isn’t implied by this model. Verified
            integrations are listed on Integrations.
          </p>
        </div>
      </div>
    </section>
  );
}
