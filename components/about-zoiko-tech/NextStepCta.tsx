import Image from "next/image";
import Link from "next/link";

export default function NextStepCta() {
  return (
    <section className="relative flex w-full items-center overflow-hidden bg-[#012226] py-[50px] lg:min-h-[303.09px]">
      {/* City skyline background */}
      <Image
        src="/about-zoiko-tech/cta-city-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Directional dark gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 20, 21, 0.95) 0%, rgba(0, 20, 21, 0.7) 55%, rgba(0, 20, 21, 0.4) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1220px] flex-col items-start justify-between gap-8 px-6 sm:px-[32px] lg:flex-row lg:items-center">
        {/* Left copy */}
        <div className="max-w-[660px]">
          <div className="py-[1px] font-poppins text-[18px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
            Next step
          </div>

          <h2 className="mt-[2px] font-plus-jakarta text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[52px]">
            Build with Zoiko Tech.
          </h2>

          <p className="mt-[13.35px] font-poppins text-[17px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[18px]">
            Explore the technology behind our platforms, or talk to our
            <br className="hidden sm:block" /> team about what you’re building.
          </p>

          <p className="mt-[17px] font-poppins text-[15px] font-normal leading-[1.65] text-[#A9C4C2]">
            Not a sales question?{" "}
            <Link
              href="/contact-us"
              className="font-semibold text-[#2FE0C8] underline transition-opacity hover:opacity-80"
            >
              Contact Us
            </Link>
          </p>
        </div>

        {/* Right actions */}
        <div className="flex flex-wrap items-center gap-[14px]">
          <a
            href="#technology-estate"
            className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5CF0DC]"
          >
            <span>Explore Technology</span>
            <Image
              src="/about-zoiko-tech/icon-arrow-right-dark.svg"
              alt=""
              width={17}
              height={17}
              className="shrink-0"
            />
          </a>

          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center rounded-[10px] border border-white/80 px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </section>
  );
}
