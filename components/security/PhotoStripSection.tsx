import Image from "next/image";

const stripTiles = [
  {
    eyebrow: "DETECT",
    caption: "Watch for threats",
    image: "/security/sec-strip-detect.webp",
  },
  {
    eyebrow: "PROTECT",
    caption: "Guard access",
    image: "/security/sec-strip-protect.webp",
  },
  {
    eyebrow: "BUILD",
    caption: "Secure by design",
    image: "/security/sec-strip-build.webp",
  },
  {
    eyebrow: "RECOVER",
    caption: "Stay resilient",
    image: "/security/sec-strip-recover.webp",
  },
] as const;

export function PhotoStripSection() {
  return (
    <section
      className="w-full overflow-hidden"
      aria-label="Security practice highlights"
    >
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:var(--lg-cols)]"
        style={{ '--lg-cols': '434.08fr 333.92fr 333.91fr 434.09fr' } as React.CSSProperties}
      >
        {stripTiles.map((tile) => (
          <figure
            key={tile.eyebrow}
            className="relative h-[280px] w-full overflow-hidden"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src={tile.image}
              alt={`${tile.eyebrow} — ${tile.caption}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
              className="object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 20, 21, 0) 35%, rgba(0, 20, 21, 0.85) 100%)",
              }}
            />
            <figcaption className="absolute bottom-[18px] left-5 right-5 z-10 flex flex-col">
              <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                {tile.eyebrow}
              </span>
              <span className="mt-1 font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-white">
                {tile.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
