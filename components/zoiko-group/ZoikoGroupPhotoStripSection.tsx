import Image from "next/image";

const STRIP_ITEMS = [
  {
    eyebrow: "GROUP",
    title: "Part of something larger",
    image: "/zoiko-group/strip-group.webp",
  },
  {
    eyebrow: "ZOIKO TECH",
    title: "Its own responsibilities",
    image: "/zoiko-group/strip-zoiko-tech.webp",
  },
  {
    eyebrow: "PRESENCE",
    title: "Entity-specific locations",
    image: "/zoiko-group/strip-presence.webp",
  },
  {
    eyebrow: "GOVERNANCE",
    title: "Clear accountability",
    image: "/zoiko-group/strip-governance.webp",
  },
];

export function ZoikoGroupPhotoStripSection() {
  return (
    <section className="w-full overflow-hidden">
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-[434.08fr_333.92fr_333.91fr_434.09fr]">
        {STRIP_ITEMS.map((item) => (
          <figure key={item.eyebrow} className="relative h-[280px] w-full overflow-hidden">
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <figcaption className="absolute inset-x-0 bottom-0 p-5">
              <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#7FF0DD]">
                {item.eyebrow}
              </p>
              <p className="mt-1 font-[family-name:var(--font-poppins)] text-[15px] font-medium leading-[24px] text-white">
                {item.title}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
