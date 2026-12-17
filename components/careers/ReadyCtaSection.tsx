import Link from "next/link";

export default function ReadyCtaSection() {
  return (
    <div className="w-full bg-white pb-[48px]">
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(230, 247, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px] flex flex-col items-center gap-[14px] text-center">
          <h2 className="font-plus-jakarta text-[40px] font-bold leading-[1.12] tracking-[-0.04em] text-[#012226] sm:text-[54px] lg:text-[64px]">
            Ready when you are.
          </h2>

          <p className="max-w-[560px] font-poppins text-[16px] font-normal leading-[1.65] text-[#51666A] sm:text-[18px]">
            Check back here for approved openings, and learn more
            <br className="hidden sm:block" /> about Zoiko Tech in the meantime.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-[14px] pt-[18px]">
            <Link
              href="/about-zoiko-tech"
              className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
            >
              <span>Explore Zoiko Tech</span>
              <img
                src="/careers/icon-arrow-right-white.svg"
                alt=""
                width={17}
                height={17}
                className="shrink-0"
              />
            </Link>

            <Link
              href="/global-vision"
              className="inline-flex items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
            >
              Global Presence
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
