import Image from "next/image";

const STORY_STEPS = [
  {
    badge: "BEFORE",
    title: "Requests pile up",
    description:
      "A request arrives by email and waits for someone to notice it.",
    responsible: "Responsible: The requester",
    image: "/workforce-productivity/story-before.webp",
  },
  {
    badge: "ORCHESTRATION",
    title: "Routed automatically",
    description:
      "The request is captured and routed to the right owner by rule.",
    responsible: "Responsible: Configured rules",
    image: "/workforce-productivity/story-orchestration.webp",
  },
  {
    badge: "HUMAN REVIEW",
    title: "A person decides",
    description:
      "The owner reviews, edits or approves — automation never decides alone.",
    responsible: "Responsible: The assigned owner",
    image: "/workforce-productivity/story-human-review.webp",
  },
  {
    badge: "OUTCOME",
    title: "Done and visible",
    description:
      "Everyone sees the status; the work is recorded for follow-up.",
    responsible: "Responsible: The team",
    image: "/workforce-productivity/story-outcome.webp",
  },
];

export default function WorkforceStoryboardSection() {
  return (
    <section
      id="how-it-could-work"
      className="w-full py-[50px]"
      style={{
        backgroundColor: "#001415",
        backgroundImage: "url('/workforce-productivity/hero-topo-bg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2]">
              Workflow storyboard
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white xl:text-[42px] xl:leading-[47.04px]">
              How a workflow could work
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#A9C4C2]">
            An illustrative scenario showing where automation helps and where people
            stay responsible.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {STORY_STEPS.map((step, idx) => (
            <article key={step.badge} className="relative flex flex-col lg:px-[14px]">
              <div
                className="relative h-[170px] w-full overflow-hidden rounded-[18px] border-[0.8px] border-[#2FE0C8]/25"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 316px"
                  className="object-cover"
                />

                <span className="absolute left-[12.8px] top-[12.8px] rounded-[6px] bg-[#2FE0C8] px-[9px] py-[5px] font-[family-name:var(--font-poppins)] text-[10.5px] font-bold leading-none tracking-[0.14em] text-[#001415]">
                  {step.badge}
                </span>
              </div>

              {idx < STORY_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[-11px] top-[74px] z-10 hidden h-[22px] w-[22px] rotate-45 border-r-[1.6px] border-t-[1.6px] border-[#2FE0C8] lg:block"
                />
              )}

              <h3 className="mt-[16px] font-[family-name:var(--font-plus-jakarta)] text-[20px] font-bold leading-[22.4px] tracking-[-0.025em] text-white">
                {step.title}
              </h3>

              <p className="mt-[6px] font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[23.1px] text-[#A9C4C2]">
                {step.description}
              </p>

              <p className="mt-[10px] font-[family-name:var(--font-poppins)] text-[12.5px] font-normal leading-[20.63px] text-[#F2C978]">
                {step.responsible}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-[22px] flex items-center gap-[12px] rounded-[12px] border-[0.8px] border-[#F2C978]/30 bg-[#F2C978]/[0.08] px-[18px] py-[14px]">
          <Image
            src="/workforce-productivity/icon-story-notice.svg"
            alt=""
            width={18}
            height={18}
            className="h-[18px] w-[18px] shrink-0"
          />
          <p className="font-[family-name:var(--font-poppins)] text-[14px] font-normal leading-[21.7px] text-[#F2DDAE]">
            Illustrative scenario — not a verified customer example, and not a
            description of a live product.
          </p>
        </div>
      </div>
    </section>
  );
}

