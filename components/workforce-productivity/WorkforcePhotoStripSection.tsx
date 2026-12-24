import Image from "next/image";

const STRIP_ITEMS = [
  {
    eyebrow: "COORDINATE",
    caption: "One shared view",
    image: "/workforce-productivity/strip-coordinate.webp",
  },
  {
    eyebrow: "AUTOMATE",
    caption: "Fewer manual steps",
    image: "/workforce-productivity/strip-automate.webp",
  },
  {
    eyebrow: "REVIEW",
    caption: "People stay in the loop",
    image: "/workforce-productivity/strip-review.webp",
  },
  {
    eyebrow: "COLLABORATE",
    caption: "Across teams",
    image: "/workforce-productivity/strip-collaborate.webp",
  },
];

export default function WorkforcePhotoStripSection() {
  return (
    <section className="w-full overflow-hidden">
      <div className="mx-auto grid w-full max-w-[1536px] grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        {STRIP_ITEMS.map((item) => (
          <figure
            key={item.eyebrow}
            className="relative h-[280px] w-full overflow-hidden bg-[#012226]"
          >
            <Image
              src={item.image}
              alt={item.caption}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 434px"
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <figcaption className="absolute bottom-[16px] left-[20px] right-[20px] z-10">
              <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                {item.eyebrow}
              </p>
              <p className="mt-[2px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-white">
                {item.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

