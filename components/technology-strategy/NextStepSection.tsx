import Image from "next/image";
import Link from "next/link";

export default function NextStepSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#012226] py-[50px]">
      <Image
        src="/technology-strategy/next-step-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-center"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(0, 20, 21, 0.95) 0%, rgba(0, 20, 21, 0.7) 55%, rgba(0, 20, 21, 0.4) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="flex max-w-[700px] flex-col">
          <p className="font-poppins text-[18px] font-semibold uppercase leading-none tracking-[0.18em] text-[#2FE0C8]">
            Next step
          </p>

          <h2 className="pt-[12px] font-plus-jakarta text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[52px]">
            See the technology in action.
          </h2>

          <p className="max-w-[560px] pt-[13.35px] font-poppins text-[17px] font-normal leading-[1.65] text-[#C4D9D7] sm:text-[18px]">
            Explore the platforms built on these foundations, or talk to our
            <br className="hidden lg:block" /> team about your architecture.
          </p>

          <div className="flex flex-wrap items-center gap-[14px] pt-[30px]">
            <a
              href="#estate-map"
              className="inline-flex items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] py-[13.5px] font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5ce8d4]"
            >
              <span>Explore Technology</span>
              <Image
                src="/technology-strategy/icon-arrow-right-dark.svg"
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

          <p className="pt-[17px] font-poppins text-[15px] font-normal leading-[1.65] text-[#A9C4C2]">
            Building something?{" "}
            <Link
              href="/developer-portal"
              className="font-semibold text-[#2FE0C8] underline underline-offset-4 hover:opacity-80"
            >
              Developer Platform
            </Link>{" "}
            ·{" "}
            <Link
              href="/trust-center"
              className="font-semibold text-[#2FE0C8] underline underline-offset-4 hover:opacity-80"
            >
              Trust Center
            </Link>{" "}
            ·{" "}
            <Link
              href="/research"
              className="font-semibold text-[#2FE0C8] underline underline-offset-4 hover:opacity-80"
            >
              Research
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
