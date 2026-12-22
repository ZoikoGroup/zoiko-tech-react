import Image from "next/image";
import Link from "next/link";

const AVATARS = [
  "/workforce-productivity/avatar-1.webp",
  "/workforce-productivity/avatar-2.webp",
  "/workforce-productivity/avatar-3.webp",
  "/workforce-productivity/avatar-4.webp",
];

export default function WorkforceHeroSection() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#012226",
        backgroundImage: [
          "url('/workforce-productivity/hero-topo-bg.webp')",
          "radial-gradient(circle at 92% 16%, rgba(2, 185, 157, 1) 0%, rgba(221, 244, 240, 0) 60%)",
          "radial-gradient(circle at 78% 35%, rgba(47, 224, 200, 0.22) 0%, rgba(47, 224, 200, 0) 65%)",
          "linear-gradient(135deg, rgba(1, 34, 38, 1) 0%, rgba(6, 50, 53, 1) 55%, rgba(13, 95, 97, 1) 100%)",
        ].join(", "),
        backgroundSize: "cover, cover, cover, cover",
        backgroundPosition: "center, center, center, center",
        backgroundRepeat: "no-repeat, no-repeat, no-repeat, no-repeat",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid min-h-[675.08px] grid-cols-1 items-center gap-10 pb-[64px] pt-[30px] lg:grid-cols-2 xl:grid-cols-[666px_666px] xl:gap-[44px]">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center gap-[8px]">
              <Image
                src="/workforce-productivity/icon-hero-eyebrow.svg"
                alt=""
                width={16}
                height={16}
                className="h-[16px] w-[16px]"
              />
              <span className="font-[family-name:var(--font-poppins)] text-[12px] font-semibold uppercase tracking-[0.2em] text-[#F2C978]">
                Solutions
              </span>
            </div>

            <h1 className="mt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[44px] font-bold leading-[1] tracking-[-0.05em] text-white sm:text-[60px] xl:text-[74px] xl:leading-[74px]">
              Workforce{" "}
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(242, 201, 120, 1) 0%, rgba(127, 240, 221, 1) 100%)",
                }}
              >
                &amp; Productivity
              </span>
            </h1>

            <p className="mt-[18px] max-w-[560px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[1.65] text-[#C4D9D7] xl:text-[19px] xl:leading-[31.35px]">
              Explore approaches to streamline workforce coordination, simplify
              repetitive processes, and support effective collaboration—subject to
              confirmed solution availability.
            </p>

            <div className="mt-[26px] flex flex-wrap items-center gap-[12px]">
              <Link
                href="#discuss"
                className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#2FE0C8] px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#5cebd6]"
              >
                <span>Discuss your workforce priorities</span>
                <Image
                  src="/workforce-productivity/icon-arrow-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px]"
                />
              </Link>

              <Link
                href="#related"
                className="inline-flex h-[50px] items-center justify-center rounded-[10px] border-[0.8px] border-white/80 px-[24px] font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore related solutions
              </Link>
            </div>

            <div className="mt-[28px] flex flex-wrap items-center gap-[14px]">
              <div className="flex items-center">
                {AVATARS.map((src, idx) => (
                  <div
                    key={src}
                    className={`relative h-[46px] w-[46px] overflow-hidden rounded-full border-[2.4px] border-[#0D5F61] bg-[#012226] ${
                      idx > 0 ? "-ml-[12px]" : ""
                    }`}
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="46px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <p className="max-w-[300px] font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#A9C4C2]">
                Built around how people actually work — with people kept in the loop.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[666px] xl:h-[532.8px]">
            <Image
              src="/workforce-productivity/hero-kanban.svg"
              alt="Workflow board with human review checkpoint"
              width={666}
              height={533}
              priority
              className="h-auto w-full xl:h-[532.8px] xl:w-[666px]"
            />

            <figure
              className="hidden overflow-hidden rounded-[20px] border-[4.8px] border-white shadow-[0_20px_40px_0_rgba(0,0,0,0.4)] xl:block xl:absolute xl:left-[572.99px] xl:top-[-47.55px] xl:h-[159.89px] xl:w-[132.62px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/workforce-productivity/hero-team-table.webp"
                alt="Team collaborating at a table"
                fill
                sizes="133px"
                className="object-cover"
              />
            </figure>

            <figure
              className="hidden overflow-hidden rounded-[20px] border-[4.8px] border-white shadow-[0_20px_40px_0_rgba(0,0,0,0.4)] xl:block xl:absolute xl:left-[-37.61px] xl:top-[432.55px] xl:h-[116.8px] xl:w-[148.62px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/workforce-productivity/hero-person-laptop.webp"
                alt="Person working on a laptop"
                fill
                sizes="149px"
                className="object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

