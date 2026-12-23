import Image from "next/image";

const STRIP_ITEMS = [
  {
    image: "/case-studies/strip-challenge.webp",
    tag: "CHALLENGE",
    caption: "What needed to change",
  },
  {
    image: "/case-studies/strip-approach.webp",
    tag: "APPROACH",
    caption: "What was done",
  },
  {
    image: "/case-studies/strip-outcome.webp",
    tag: "OUTCOME",
    caption: "What was measured",
  },
  {
    image: "/case-studies/strip-permission.webp",
    tag: "PERMISSION",
    caption: "Approved to share",
  },
] as const;

export function PhotoStripSection() {
  return (
    <section aria-label="Case study proof chain" className="w-full">
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-[434fr_334fr_334fr_434fr]">
        {STRIP_ITEMS.map((item) => (
          <figure
            key={item.tag}
            className="relative h-[280px] overflow-hidden bg-[#012226]"
          >
            <Image
              src={item.image}
              alt={item.caption}
              fill
              className="object-cover object-center"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <figcaption className="absolute inset-x-5 bottom-4 z-10">
              <span
                className="block font-poppins text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]"
                style={{ color: "#7FF0DD" }}
              >
                {item.tag}
              </span>
              <span
                className="mt-0.5 block font-poppins text-[14.5px] leading-[1.6] text-white"
                style={{ color: "#FFFFFF" }}
              >
                {item.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
