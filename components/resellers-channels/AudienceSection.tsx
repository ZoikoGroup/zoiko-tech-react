import Image from "next/image";

const audienceCards = [
  {
    title: "Potential resellers",
    description: "Want to understand the model and whether to inquire.",
    quote: "“Is resale a fit for us?”",
    image: "/resellers-channels/audience-resellers.webp",
  },
  {
    title: "Distributors & channel operators",
    description: "Assessing territory and go-to-market alignment.",
    quote: "“How might our network fit?”",
    image: "/resellers-channels/audience-distributors.webp",
  },
  {
    title: "Service providers",
    description: "Exploring services-led commercial possibilities.",
    quote: "“Can services lead the offer?”",
    image: "/resellers-channels/audience-services.webp",
  },
  {
    title: "Enterprise buyers",
    description: "Checking how channel relationships are governed.",
    quote: "“Who is responsible for what?”",
    image: "/resellers-channels/audience-buyers.webp",
  },
] as const;

export function AudienceSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-[32px]">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-[24px] lg:grid-cols-2 lg:gap-[48px]">
          <div className="flex flex-col">
            <span className="font-poppins text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Who this is for
            </span>
            <h2 className="pt-[12px] font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px]">
              Find yourself here
            </h2>
          </div>

          <p className="font-poppins text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            A quick self-check — not a hard eligibility rule. Approved criteria,
            where they exist, are shared during review.
          </p>
        </div>

        {/* 4 portrait overlay cards */}
        <div className="grid grid-cols-1 gap-[18px] pt-[44px] sm:grid-cols-2 lg:grid-cols-4">
          {audienceCards.map((card) => (
            <article
              key={card.title}
              className="relative flex h-[380px] flex-col justify-end overflow-hidden rounded-[22px]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 281px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.05) 25%, rgba(0, 20, 21, 0.92) 75%)",
                }}
              />

              <div className="relative z-10 flex flex-col p-[22px]">
                <h3 className="font-plus-jakarta text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                  {card.title}
                </h3>

                <p className="pt-[6px] font-poppins text-[14px] font-normal leading-[23.1px] text-[#C4D9D7]">
                  {card.description}
                </p>

                <div className="pt-[12px]">
                  <span className="inline-block rounded-[8px] bg-[#2FE0C8]/14 px-[10px] py-[6.6px] font-poppins text-[12.5px] font-normal leading-[20.63px] text-[#7FF0DD]">
                    {card.quote}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
