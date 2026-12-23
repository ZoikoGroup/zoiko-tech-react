import Image from "next/image";

const reviewTopics = [
  "Product knowledge",
  "Sales resources",
  "Technical onboarding",
  "Brand guidelines",
] as const;

const stripItems = [
  {
    eyebrow: "RESALE",
    caption: "Your customer relationship",
    image: "/resellers-channels/strip-resale.webp",
  },
  {
    eyebrow: "DISTRIBUTION",
    caption: "Supporting a network",
    image: "/resellers-channels/strip-distribution.webp",
  },
  {
    eyebrow: "REFERRAL",
    caption: "Introductions that matter",
    image: "/resellers-channels/strip-referral.webp",
  },
  {
    eyebrow: "SERVICES",
    caption: "Expertise around the offer",
    image: "/resellers-channels/strip-services.webp",
  },
] as const;

export function EnablementAndStripSection() {
  return (
    <>
      {/* Value & enablement card (#1649:4661) */}
      <section
        className="w-full py-[50px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
        }}
      >
        <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
          <div className="grid grid-cols-1 overflow-hidden rounded-[26px] border border-[#D5E8E6] bg-white lg:min-h-[445.52px] lg:grid-cols-[minmax(0,528.47fr)_minmax(0,645.92fr)]">
            {/* Left training photo */}
            <div
              className="relative min-h-[280px] lg:min-h-[443.93px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src="/resellers-channels/enablement-training.webp"
                alt="Training session in progress"
                fill
                sizes="(max-width: 1024px) 100vw, 529px"
                className="object-cover"
              />
            </div>

            {/* Right enablement details */}
            <div className="flex flex-col p-[28px] sm:p-[44px]">
              <span className="font-poppins text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1E6E73]">
                Value &amp; enablement
              </span>

              <h2 className="pt-[10px] font-plus-jakarta text-[24px] font-bold leading-[31.36px] tracking-[-0.025em] text-[#0B1F22] sm:text-[28px]">
                Support is shared only when it’s approved
              </h2>

              <div className="pt-[18px]">
                <div className="flex items-center gap-[14px] rounded-[16px] border border-dashed border-[#A8DDD6] bg-[#EEFAF8] p-[18px]">
                  <Image
                    src="/resellers-channels/icon-enablement-folder.svg"
                    alt=""
                    width={28}
                    height={28}
                    className="shrink-0"
                  />
                  <p className="font-poppins text-[16px] leading-[26.4px] text-[#0B1F22]">
                    <strong className="font-bold">
                      No enablement benefits are published yet.
                    </strong>
                    <br />
                    We won’t list tools, training or co-marketing until each is
                    approved and available.
                  </p>
                </div>
              </div>

              <p className="pt-[18px] font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                Topics that may be discussed during review:
              </p>

              <ul className="grid grid-cols-1 gap-[10px] pt-[12px] sm:grid-cols-2">
                {reviewTopics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-center gap-[10px] rounded-[12px] border border-[#D5E8E6] p-[12px]"
                  >
                    <Image
                      src="/resellers-channels/icon-check-teal.svg"
                      alt=""
                      width={18}
                      height={18}
                      className="shrink-0"
                    />
                    <span className="font-poppins text-[14.5px] font-normal leading-[23.92px] text-[#0B1F22]">
                      {topic}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width 4-photo visual banner strip (#1649:5302) */}
      <section className="w-full overflow-hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[434.08fr_333.93fr_333.91fr_338fr]">
          {stripItems.map((item) => (
            <figure
              key={item.eyebrow}
              className="relative h-[240px] w-full overflow-hidden sm:h-[280px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={item.image}
                alt={item.caption}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0) 45%, rgba(0, 20, 21, 0.78) 100%)",
                }}
              />
              <figcaption className="absolute inset-x-[20px] bottom-[20px] z-10">
                <span className="block font-poppins text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                  {item.eyebrow}
                </span>
                <span className="block font-poppins text-[14.5px] font-normal leading-[23.92px] text-white">
                  {item.caption}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
