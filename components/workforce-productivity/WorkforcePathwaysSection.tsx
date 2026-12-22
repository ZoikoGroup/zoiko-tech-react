import Image from "next/image";
import Link from "next/link";

const PATHWAYS = [
  {
    title: "Work coordination",
    description: "Bring tasks, owners and status into one shared view.",
    image: "/workforce-productivity/pathway-coordination.webp",
    icon: "/workforce-productivity/icon-pathway-coordination.svg",
  },
  {
    title: "Process automation",
    description: "Reduce repetitive handoffs with rules and review steps.",
    image: "/workforce-productivity/pathway-automation.webp",
    icon: "/workforce-productivity/icon-pathway-automation.svg",
  },
  {
    title: "Collaboration",
    description: "Help teams work together across locations and tools.",
    image: "/workforce-productivity/pathway-collaboration.webp",
    icon: "/workforce-productivity/icon-pathway-collaboration.svg",
  },
  {
    title: "Knowledge access",
    description: "Make the right information easy to find at the right time.",
    image: "/workforce-productivity/pathway-knowledge.webp",
    icon: "/workforce-productivity/icon-pathway-knowledge.svg",
  },
  {
    title: "Workforce insights",
    description: "Give leaders a clearer view of how work flows.",
    image: "/workforce-productivity/pathway-insights.webp",
    icon: "/workforce-productivity/icon-pathway-insights.svg",
  },
];

export default function WorkforcePathwaysSection() {
  return (
    <section
      id="pathways"
      className="w-full py-[96px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Solution pathways
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Five ways to improve how work flows
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Pathway descriptions are example framing. Specific capabilities are shown
            only once approved.
          </p>
        </div>

        <div className="mt-[44px] flex items-center gap-[16px] rounded-[18px] border-[0.8px] border-[#F1DDAE] bg-[#FFF8E8] px-[24px] py-[20px]">
          <Image
            src="/workforce-productivity/icon-status-info.svg"
            alt=""
            width={26}
            height={26}
            className="h-[26px] w-[26px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#6B5216]">
            Detailed workforce solution information is being prepared. Explore{" "}
            <Link
              href="/solutions"
              className="font-semibold text-[#1E6E73] underline"
            >
              related solutions
            </Link>{" "}
            or contact the team through an approved route.
          </p>
        </div>

        <div className="mt-[24px] flex flex-col gap-[16px]">
          {PATHWAYS.map((pathway) => (
            <article
              key={pathway.title}
              className="grid min-h-[173.32px] grid-cols-1 overflow-hidden rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] lg:grid-cols-[260px_1fr_291.11px]"
            >
              <div
                className="relative min-h-[173px] w-full"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={pathway.image}
                  alt={pathway.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 260px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col justify-center gap-[6px] p-[24px]">
                <h3 className="flex items-center gap-[10px] font-[family-name:var(--font-plus-jakarta)] text-[22px] font-bold leading-[24.64px] tracking-[-0.025em] text-[#0B1F22]">
                  <Image
                    src={pathway.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-[20px] w-[20px] shrink-0"
                  />
                  <span>{pathway.title}</span>
                </h3>
                <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                  {pathway.description}
                </p>
              </div>

              <div className="flex items-center border-t-[0.8px] border-dashed border-[#D5E8E6] p-[24px] lg:border-l-[0.8px] lg:border-t-0">
                <span className="inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] text-[#8A5E00]">
                    Capabilities pending approval
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

