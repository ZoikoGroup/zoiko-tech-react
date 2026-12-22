import Image from "next/image";
import Link from "next/link";

const IT_CARDS = [
  {
    title: "Identity",
    description: "How people sign in and are recognized.",
    icon: "/workforce-productivity/icon-it-identity.svg",
    bullets: [
      "Single sign-on where supported",
      "Joiner, mover, leaver processes",
    ],
  },
  {
    title: "Systems of record",
    description: "Where authoritative data lives.",
    icon: "/workforce-productivity/icon-it-records.svg",
    bullets: [
      "HR systems stay the source of truth",
      "No duplicate employee records",
    ],
  },
  {
    title: "Data flow",
    description: "What moves where, and why.",
    icon: "/workforce-productivity/icon-it-dataflow.svg",
    bullets: ["Minimum necessary data", "Documented directions"],
  },
  {
    title: "Access governance",
    description: "Who can see and change what.",
    icon: "/workforce-productivity/icon-it-access.svg",
    bullets: ["Least-privilege roles", "Regular access reviews"],
  },
];

export default function WorkforceIntegrationsSection() {
  return (
    <section
      id="integrations"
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
              Architecture &amp; integrations
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              What IT will want to know
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Considerations, not claims. No partner or product names are implied.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-4">
          {IT_CARDS.map((card) => (
            <article
              key={card.title}
              className="flex flex-col rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white p-[24px]"
            >
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-[#012226]">
                <Image
                  src={card.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-[20px] w-[20px]"
                />
              </div>

              <h3 className="mt-[14px] font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                {card.title}
              </h3>

              <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#51666A]">
                {card.description}
              </p>

              <ul className="mt-[12px] flex flex-col gap-[6px]">
                {card.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-[8px]">
                    <span className="pt-[2px]">
                      <Image
                        src="/workforce-productivity/icon-it-check.svg"
                        alt=""
                        width={15}
                        height={15}
                        className="h-[15px] w-[15px] shrink-0"
                      />
                    </span>
                    <span className="font-[family-name:var(--font-poppins)] text-[13px] font-normal leading-[21.45px] text-[#0B1F22]">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-[22px] flex items-center gap-[12px] rounded-[12px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[18px] py-[14px]">
          <Image
            src="/workforce-productivity/icon-it-notice.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#6B5216]">
            Supported integrations will be listed on{" "}
            <Link
              href="/integrations"
              className="font-semibold text-[#1E6E73] hover:underline"
            >
              Integrations
            </Link>{" "}
            once verified.
          </p>
        </div>
      </div>
    </section>
  );
}

