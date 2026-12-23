import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });

const stages = [
  {
    title: "Organization assessment",
    text: "Understand goals, people and current tools.",
    tag: "Discovery",
    image: "/health/10.png",
    alt: "A team planning with sticky notes on a wall",
  },
  {
    title: "Scope",
    text: "Agree what’s in and out — non-clinical by default.",
    tag: "Gate: Scope sign-off",
    image: "/health/11.png",
    alt: "Two people reviewing handwritten notes beside a laptop",
  },
  {
    title: "Data & clinical review",
    text: "Check data types and any clinical-safety implications.",
    tag: "Gate: Review required",
    image: "/health/12.png",
    alt: "A hospital reception desk",
  },
  {
    title: "Integration review",
    text: "Assess interfaces and responsibilities.",
    tag: "Gate: Technical review",
    image: "/health/13.png",
    alt: "An engineer working on a laptop among technical equipment",
  },
  {
    title: "Evaluation",
    text: "Pilot carefully and measure against agreed goals.",
    tag: "Conditional",
    image: "/health/14.png",
    alt: "Hands typing on a laptop beside a stethoscope",
  },
];

export default function JourneyTimeline() {
  return (
    <section className={`${jakarta.className} bg-white px-6 py-12 sm:px-10`}>
      <div className="mx-auto max-w-[1176px]">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Illustrative journey
        </p>
        <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0C2529] sm:text-4xl">
            How an evaluation could unfold
          </h2>
          <p className="text-sm text-slate-500 lg:pb-1">
            Each stage includes review gates — especially for data and clinical
            safety.
          </p>
        </div>

        <ol className="relative mx-auto mt-11 max-w-[876px]">
          {/* Vertical line: left on mobile, centred from md up */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-6 w-0.5 -translate-x-1/2 bg-linear-to-b from-[#2DD4BF] to-[#93B4E8] md:left-1/2"
          />

          {stages.map((stage, i) => {
            const flipped = i % 2 === 1;

            return (
              <li
                key={stage.title}
                className="relative grid grid-cols-[48px_1fr] items-center gap-x-4 gap-y-3 py-2.5 md:grid-cols-[1fr_96px_1fr] md:gap-x-0"
              >
                <span className="relative z-10 col-start-1 row-span-2 row-start-1 flex h-12 w-12 items-center justify-center self-center rounded-full border-2 border-[#2DD4BF] bg-white text-sm font-bold text-[#0C2529] md:col-start-2 md:row-span-1 md:justify-self-center">
                  {i + 1}
                </span>

                <div
                  className={`relative col-start-2 row-start-1 aspect-[219/84] overflow-hidden rounded-2xl ${
                    flipped ? "md:col-start-3" : "md:col-start-1"
                  }`}
                >
                  <Image
                    src={stage.image}
                    alt={stage.alt}
                    fill
                    sizes="(min-width: 768px) 390px, 80vw"
                    className="object-cover"
                  />
                </div>

                <div
                  className={`col-start-2 row-start-2 md:row-start-1 ${
                    flipped ? "md:col-start-1 md:text-right" : "md:col-start-3"
                  }`}
                >
                  <h3 className="text-lg font-bold tracking-[-0.01em] text-[#0C2529]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-5 text-slate-500">
                    {stage.text}
                  </p>
                  <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-amber-500"
                    />
                    {stage.tag}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
