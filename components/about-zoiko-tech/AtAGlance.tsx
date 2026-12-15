import Image from "next/image";

const glanceCards = [
  {
    icon: "/about-zoiko-tech/icon-glance-company.svg",
    title: "What is Zoiko Tech?",
    body: (
      <>
        A California-based global
        <br className="hidden lg:block" /> technology company building
        <br className="hidden lg:block" /> AI, digital infrastructure,
        <br className="hidden lg:block" /> enterprise software,
        <br className="hidden lg:block" /> communications technology,
        <br className="hidden lg:block" /> financial systems and industry
        <br className="hidden lg:block" /> platforms.
      </>
    ),
  },
  {
    icon: "/about-zoiko-tech/icon-glance-hq.svg",
    title: "Where is it headquartered?",
    body: (
      <>
        Global HQ in Sacramento,
        <br className="hidden lg:block" /> California. European HQ in
        <br className="hidden lg:block" /> London, United Kingdom.
      </>
    ),
  },
  {
    icon: "/about-zoiko-tech/icon-glance-domains.svg",
    title: "What does it build?",
    body: (
      <>
        Technology across six
        <br className="hidden lg:block" /> connected domains, from
        <br className="hidden lg:block" /> foundational infrastructure to
        <br className="hidden lg:block" /> industry-specific applications.
      </>
    ),
  },
  {
    icon: "/about-zoiko-tech/icon-glance-group.svg",
    title: (
      <>
        How is it related to Zoiko
        <br />
        Group?
      </>
    ),
    body: (
      <>
        Zoiko Tech is a Zoiko Group
        <br className="hidden lg:block" /> company and acts as a
        <br className="hidden lg:block" /> technology engine across parts
        <br className="hidden lg:block" /> of the wider group ecosystem.
      </>
    ),
    tightTitleLeading: true,
  },
];

export default function AtAGlance() {
  return (
    <section
      id="at-a-glance"
      className="relative flex w-full flex-col justify-center overflow-hidden pb-[50px] pt-10 lg:h-[463px] lg:pt-0"
      style={{
        background:
          "linear-gradient(180deg, rgba(2, 46, 49, 1) 0%, rgba(13, 95, 97, 1) 100%)",
      }}
    >
      {/* Mask vertical stripe overlay */}
      <img
        src="/about-zoiko-tech/at-a-glance-mask.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col gap-[14px] px-6 sm:px-[32px]">
        <h2 className="pb-[0.8px] font-poppins text-[15px] font-semibold uppercase leading-[1.12] tracking-[0.16em] text-[#7FF0DD]">
          At a glance
        </h2>

        <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-4">
          {glanceCards.map((card, index) => (
            <article
              key={index}
              className="flex flex-col gap-[7px] rounded-[18px] bg-white px-[22px] py-[24px] shadow-[0px_24px_50px_0px_rgba(0,20,21,0.25)] lg:min-h-[302px] lg:px-[20px]"
            >
              <div
                className="mb-[6px] flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px]"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(228, 247, 244, 1) 0%, rgba(201, 238, 233, 1) 100%)",
                }}
              >
                <Image
                  src={card.icon}
                  alt=""
                  width={26}
                  height={26}
                  className="shrink-0"
                />
              </div>

              <h3
                className={`font-poppins text-[17px] font-semibold text-[#0B1F22] ${
                  card.tightTitleLeading ? "leading-[1.12]" : "leading-[19px]"
                }`}
              >
                {card.title}
              </h3>

              <p className="font-poppins text-[14.5px] font-normal leading-[23.2px] text-[#51666A] lg:tracking-[-0.01em]">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
