import Image from "next/image";

const FORMAT_ITEMS = [
  {
    title: "Publication & update dates",
    description: "So you always know how current it is.",
    icon: "/newsroom/icon-format-dates.svg",
  },
  {
    title: "Type and publisher",
    description: "Clear labels for releases, updates and statements.",
    icon: "/newsroom/icon-format-type.svg",
  },
  {
    title: "Attributed quotations",
    description: "Every quote names its source.",
    icon: "/newsroom/icon-format-quotes.svg",
  },
  {
    title: "Corrections & updates",
    description: "Version notes explain what changed and why.",
    icon: "/newsroom/icon-format-corrections.svg",
  },
  {
    title: "Share link",
    description: "A stable link to the official version.",
    icon: "/newsroom/icon-format-share.svg",
  },
];

export default function NewsroomArticleFormatSection() {
  return (
    <section
      id="article-format"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Article format
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              What every article includes
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            A specimen of the article layout — not a real announcement.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 items-start gap-[28px] lg:grid-cols-2">
          <div className="relative rounded-[8px] border-[0.8px] border-[#D5E8E6] bg-white p-[28px]">
            <span className="absolute right-[16.8px] top-[16.8px] inline-flex h-[22.4px] items-center rounded-[4px] bg-[#FFF3DA] px-[8px] font-[family-name:var(--font-poppins)] text-[10px] font-bold uppercase leading-none tracking-[0.16em] text-[#8A5E00]">
              SPECIMEN
            </span>

            <p className="font-[family-name:var(--font-poppins)] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1E6E73]">
              Press release
            </p>

            <h3 className="mt-[8px] font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[31.2px] tracking-[-0.025em] text-[#0B1F22] sm:text-[26px]">
              Article headline appears here
            </h3>

            <p className="mt-[12px] border-b-[0.8px] border-[#D5E8E6] pb-[12px] font-[family-name:var(--font-poppins)] text-[13px] font-normal text-[#51666A]">
              Published YYYY-MM-DD · Updated YYYY-MM-DD · Zoiko Tech
            </p>

            <p className="mt-[12px] font-[Georgia,serif] text-[16px] font-normal leading-[27.2px] text-[#4A5856]">
              The opening paragraph states the news plainly, with the facts a
              reader needs first.
            </p>

            <blockquote className="mt-[14px] border-l-[2.4px] border-[#2FE0C8] pl-[14px] font-[Georgia,serif] text-[16px] font-normal italic leading-[26.4px] text-[#4A5856]">
              “Quotations appear only with approved attribution.” — Name, Title
            </blockquote>

            <div className="mt-[14px] rounded-[6px] bg-[#F4FAF9] px-[12px] py-[10px]">
              <p className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[19.5px] text-[#51666A]">
                Correction note: date, reason and a link to the corrected text
                appear here whenever an article changes.
              </p>
            </div>
          </div>

          <ul className="flex flex-col gap-[10px]">
            {FORMAT_ITEMS.map((item) => (
              <li
                key={item.title}
                className="flex min-h-[86.4px] items-center gap-[14px] rounded-[12px] border-[0.8px] border-[#D5E8E6] bg-white p-[16px]"
              >
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] bg-[#DDF4F2]">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-[20px] w-[20px]"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-[family-name:var(--font-poppins)] text-[16px] font-bold leading-[26.4px] text-[#0B1F22]">
                    {item.title}
                  </span>
                  <span className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[26.4px] text-[#51666A]">
                    {item.description}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
