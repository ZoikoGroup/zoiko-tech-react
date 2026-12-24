import Image from "next/image";
import Link from "next/link";

export function ZoikoGroupHeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at 75% 40%, rgba(242, 201, 120, 0.18) 0%, rgba(242, 201, 120, 0) 70%), linear-gradient(135deg, #021A1C 0%, #06302F 50%, #0B4A45 100%)",
      }}
    >
      {/* Background decorative texture */}
      <Image
        src="/zoiko-group/hero-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none select-none object-cover opacity-100"
      />

      {/* Right hero visual positioned as in Figma (x:641, y:84.2, 837x613 inside 1536x714) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-0 mx-auto hidden max-w-[1536px] lg:block">
        <div
          className="absolute"
          style={{ left: "41.73%", top: "84px", width: "54.49%", maxWidth: "837px" }}
        >
          <Image
            src="/zoiko-group/hero-visual.webp"
            alt="Zoiko Group corporate architecture"
            width={837}
            height={613}
            priority
            sizes="(max-width: 1024px) 0px, 837px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex min-h-[714px] max-w-[1536px] flex-col justify-center px-6 py-20 sm:px-10 lg:px-[80px] lg:py-0">
        <div className="max-w-[652px]">
          {/* Eyebrow */}
          <div className="mb-5 flex items-center gap-3.5">
            <span
              className="inline-block h-[2px] w-[34px] shrink-0"
              style={{
                background: "linear-gradient(90deg, #C9A24A 0%, #F2C978 100%)",
              }}
            />
            <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase leading-none tracking-[0.24em] text-[#F2C978]">
              COMPANY
            </span>
          </div>

          {/* H1 */}
          <h1 className="font-[family-name:var(--font-plus-jakarta)] text-[56px] font-extrabold leading-[1] tracking-[-0.055em] text-white sm:text-[72px] lg:text-[88px] lg:leading-[88px]">
            Zoiko{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, #E8B85A 0%, #FFE3A3 100%)",
              }}
            >
              Group
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-[540px] font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[1.65] text-[#C9DAD7] sm:text-[19.5px] sm:leading-[32.17px]">
            Zoiko Tech is a Zoiko Group company. This page explains how that
            relationship works — and where Zoiko Tech’s own responsibilities,
            contracts and support begin.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="#businesses"
              className="inline-flex h-[50px] items-center gap-2.5 rounded-[10px] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#012226] transition hover:brightness-105"
              style={{
                background: "linear-gradient(90deg, #E8B85A 0%, #F2C978 100%)",
              }}
            >
              <span>Explore our businesses</span>
              <Image
                src="/zoiko-group/icon-arrow-down-dark.svg"
                alt=""
                width={17}
                height={17}
                className="h-[17px] w-[17px]"
              />
            </Link>
            <Link
              href="#relationship"
              className="inline-flex h-[50px] items-center rounded-[10px] border border-white/50 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              How we’re related
            </Link>
          </div>

          {/* Entity Info Pill Card */}
          <div className="mt-9 flex max-w-[520px] items-center gap-4 rounded-[18px] border-[0.8px] border-[#F2C978]/35 bg-white/[0.06] px-[18px] py-[16px] backdrop-blur-sm">
            <div
              className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px]"
              style={{
                background: "linear-gradient(135deg, #E8B85A 0%, #F2C978 100%)",
              }}
            >
              <Image
                src="/zoiko-group/icon-building-gold.svg"
                alt=""
                width={20}
                height={20}
                className="h-5 w-5"
              />
            </div>
            <div>
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[15px] font-semibold leading-[1.35] text-white">
                Zoiko Tech Inc. · a Zoiko Group company
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[1.45] text-[#C4D9D7]">
                Further entity details are shown only once verified by Legal.
              </p>
            </div>
          </div>
        </div>

        {/* Mobile hero visual */}
        <div className="mt-10 block lg:hidden">
          <Image
            src="/zoiko-group/hero-visual.webp"
            alt="Zoiko Group corporate architecture"
            width={837}
            height={613}
            sizes="(max-width: 1024px) 100vw, 0px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
