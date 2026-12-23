const STRIP_ITEMS = [
  {
    image: "/press-and-media/strip-media.webp",
    tag: "MEDIA",
    caption: "Resources for the press",
  },
  {
    image: "/press-and-media/strip-brand.webp",
    tag: "BRAND",
    caption: "Used consistently",
  },
  {
    image: "/press-and-media/strip-news.webp",
    tag: "NEWS",
    caption: "Official releases",
  },
  {
    image: "/press-and-media/strip-people.webp",
    tag: "PEOPLE",
    caption: "Approved voices",
  },
];

export default function PhotoStripSection() {
  return (
    <section aria-label="Press and media highlights" className="w-full">
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-[434fr_334fr_334fr_434fr]">
        {STRIP_ITEMS.map((item) => (
          <figure
            key={item.tag}
            className="relative h-[280px] overflow-hidden"
          >
            <img
              src={item.image}
              alt={item.caption}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0.08) 35%, rgba(0, 20, 21, 0.88) 100%)",
              }}
            />
            <figcaption className="absolute inset-x-5 bottom-4 z-10">
              <span className="block font-poppins text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                {item.tag}
              </span>
              <span
                className="mt-0.5 block font-poppins text-[15px] font-medium text-white"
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
