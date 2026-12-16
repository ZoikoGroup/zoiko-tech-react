import Image from "next/image";
import Link from "next/link";

export default function StartConversationCtaSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-[16px] px-6 text-center sm:px-[32px]">
        <p className="pt-[1px] pb-[2px] font-inter text-[13px] font-medium tracking-[0.08em] text-[#1E6E73]">
          38.58° N → 51.52° N → wherever you are
        </p>

        <h2 className="max-w-[900px] font-plus-jakarta text-[40px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[52px] lg:text-[60px]">
          Start a conversation from
          <br />
          <span className="text-[#1E6E73]">anywhere.</span>
        </h2>

        <div className="flex flex-wrap items-stretch justify-center gap-[14px] pt-[16px]">
          <Link
            href="/contact-us"
            className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-[24px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-[#17585C]"
          >
            <span>Talk to Zoiko Tech</span>
            <Image
              src="/global-presence/icon-arrow-right-white.svg"
              alt=""
              width={17}
              height={17}
              className="shrink-0"
            />
          </Link>

          <Link
            href="/careers"
            className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
          >
            Explore Careers
          </Link>

          <Link
            href="/partners"
            className="inline-flex h-[50px] items-center justify-center rounded-[10px] border border-[#1E6E73] bg-white px-[24px] font-poppins text-[15px] font-semibold text-[#1E6E73] transition-colors hover:bg-[#EEFAF8]"
          >
            Partner with Zoiko
          </Link>
        </div>
      </div>
    </section>
  );
}
