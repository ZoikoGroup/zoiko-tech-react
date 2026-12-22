import Image from "next/image";
import Link from "next/link";

const CHALLENGES = [
  {
    title: "Fragmented work",
    description: "Tasks spread across tools and inboxes.",
    icon: "/workforce-productivity/icon-challenge-fragmented.svg",
  },
  {
    title: "Manual handoffs",
    description: "Repetitive steps slow everything down.",
    icon: "/workforce-productivity/icon-challenge-manual.svg",
  },
  {
    title: "Limited visibility",
    description: "Hard to see where work is stuck.",
    icon: "/workforce-productivity/icon-challenge-visibility.svg",
  },
  {
    title: "Collaboration friction",
    description: "Teams struggle to work across locations.",
    icon: "/workforce-productivity/icon-challenge-friction.svg",
  },
  {
    title: "Adoption barriers",
    description: "New tools don’t stick or aren’t accessible.",
    icon: "/workforce-productivity/icon-challenge-adoption.svg",
  },
];

export default function WorkforceChallengesSection() {
  return (
    <section id="challenges" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Common challenges
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Which of these sounds familiar?
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Example categories to help you find the right pathway.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-5">
          {CHALLENGES.map((item) => (
            <Link
              key={item.title}
              href="#pathways"
              className="group flex min-h-[212.02px] flex-col gap-[10px] rounded-[20px] border-[0.8px] border-[#EFE4D2] bg-white px-[20px] py-[22px] transition-colors hover:border-[#1E6E73]/50"
            >
              <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#FFF3DA]">
                <Image
                  src={item.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-[20px] w-[20px]"
                />
              </div>

              <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold text-[#0B1F22]">
                {item.title}
              </h3>

              <p className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#51666A]">
                {item.description}
              </p>

              <span className="mt-auto pt-2 font-[family-name:var(--font-poppins)] text-[13.5px] font-semibold leading-[22.27px] text-[#1E6E73] group-hover:underline">
                See pathway →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

