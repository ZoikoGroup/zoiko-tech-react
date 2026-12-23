import Link from "next/link";

const SPOKESPERSON_PHOTOS = [
  {
    src: "/press-and-media/spokesperson-1.webp",
    alt: "Zoiko Tech spokesperson briefing",
    heightClass: "h-[280px] sm:h-[380px] lg:h-[511px]",
  },
  {
    src: "/press-and-media/spokesperson-2.webp",
    alt: "Zoiko Tech executive speaker",
    heightClass: "h-[280px] sm:h-[380px] lg:h-[511px]",
  },
  {
    src: "/press-and-media/spokesperson-3.webp",
    alt: "Zoiko Tech team interview",
    heightClass: "h-[180px] lg:h-[227px]",
  },
  {
    src: "/press-and-media/spokesperson-4.webp",
    alt: "Zoiko Tech leadership discussion",
    heightClass: "h-[180px] lg:h-[227px]",
  },
];

export default function SpokespeopleSection() {
  return (
    <section id="spokespeople" className="scroll-mt-40 bg-white py-[50px]">
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#D5E8E6] bg-white lg:grid-cols-2">
          {/* Left 2x2 Photo Collage */}
          <div className="grid grid-cols-2 gap-[6px]">
            {SPOKESPERSON_PHOTOS.map((photo) => (
              <div
                key={photo.src}
                className={`overflow-hidden ${photo.heightClass}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>

          {/* Right Content */}
          <div className="flex flex-col justify-center p-7 sm:p-9">
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Spokespeople
            </p>

            <h2 className="mt-2 font-plus-jakarta text-[28px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#0B1F22] sm:text-[34px]">
              Who speaks for Zoiko Tech
            </h2>

            <p className="mt-3 font-poppins text-[15.5px] leading-[26px] text-[#51666A]">
              Approved public biographies and areas of expertise will appear
              here. Until then, interview requests are routed by topic.
            </p>

            <Link
              href="/leadership-and-governance"
              className="mt-5 inline-flex w-fit items-center gap-2 font-poppins text-[15px] font-semibold leading-[24.75px] text-[#1E6E73] transition-colors hover:underline"
            >
              <span>See Leadership &amp; Governance</span>
              <img
                src="/press-and-media/icon-arrow-teal.svg"
                alt=""
                width={16}
                height={16}
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
