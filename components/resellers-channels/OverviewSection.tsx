import Image from "next/image";

const notItems = [
  "a partner login",
  "a pricing commitment",
  "an approval system",
] as const;

export function OverviewSection() {
  return (
    <section className="w-full bg-white pb-[72px] pt-[55px] lg:pb-[96px]">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-[36px] px-5 sm:px-[32px] lg:grid-cols-2 lg:gap-[56px]">
        {/* Left layered photo collage (#1649:4211) */}
        <div className="relative mx-auto h-[380px] w-full max-w-[560px] sm:h-[460px]">
          <div className="relative h-[78%] w-[68%] overflow-hidden rounded-[22px] bg-[#012226] shadow-[0px_30px_60px_0px_rgba(1,34,38,0.2)]">
            <Image
              src="/resellers-channels/overview-workspace.webp"
              alt="Modern office workspace"
              fill
              sizes="(max-width: 1024px) 68vw, 381px"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-0 right-0 h-[58%] w-[52%] overflow-hidden rounded-[22px] border-[5.6px] border-white bg-[#012226] shadow-[0px_30px_60px_0px_rgba(1,34,38,0.2)]">
            <Image
              src="/resellers-channels/overview-team.webp"
              alt="Team planning together"
              fill
              sizes="(max-width: 1024px) 52vw, 291px"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-[40px] left-[12px] flex items-center gap-[10px] rounded-[14px] bg-white px-[16px] py-[14px] shadow-[0px_18px_40px_0px_rgba(1,34,38,0.18)] sm:bottom-[58px] sm:left-[18px]">
            <Image
              src="/resellers-channels/icon-overview-badge.svg"
              alt=""
              width={20}
              height={20}
              className="shrink-0"
            />
            <p className="w-[178px] font-poppins text-[13.5px] font-normal leading-[22.27px] text-[#51666A]">
              Informational page — not an application, offer or agreement.
            </p>
          </div>
        </div>

        {/* Right relationship overview copy */}
        <div className="flex flex-col">
          <span className="font-poppins text-[16.5px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
            Relationship overview
          </span>

          <h2 className="pt-[14px] font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[40px]">
            What a channel relationship could involve
          </h2>

          <p className="pt-[16px] font-poppins text-[16.5px] font-normal leading-[27.23px] text-[#51666A]">
            Channel partners help organizations reach Zoiko Tech offerings
            through a trusted local relationship — by reselling, distributing,
            referring, or pairing offerings with their own services.
          </p>

          <p className="pt-[14px] font-poppins text-[16.5px] font-normal leading-[27.23px] text-[#51666A]">
            Every relationship is reviewed and agreed separately. This page
            explains the options at a non-contractual level so you can decide
            whether to start a conversation.
          </p>

          <div className="grid grid-cols-1 gap-[10px] pt-[22px] sm:grid-cols-3">
            {notItems.map((label) => (
              <div
                key={label}
                className="flex min-h-[97.95px] flex-col justify-start gap-[4px] rounded-[14px] border border-[#D5E8E6] bg-[#EEFAF8] p-[14px]"
              >
                <span className="font-poppins text-[12px] font-bold uppercase leading-[19.8px] tracking-[0.1em] text-[#1E6E73]">
                  Not
                </span>
                <span className="font-poppins text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
