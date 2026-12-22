import Image from "next/image";
import type React from "react";

const stripItems = [
  {
    label: "FIND",
    caption: "Spot the flaw",
    image: "/responsible-disclosure/rd-route-vuln.webp",
  },
  {
    label: "DOCUMENT",
    caption: "Minimal, redacted",
    image: "/responsible-disclosure/rd-strip-doc.webp",
  },
  {
    label: "REPORT",
    caption: "Through a secure channel",
    image: "/responsible-disclosure/rd-strip-report.webp",
  },
  {
    label: "COORDINATE",
    caption: "Fix before disclosure",
    image: "/responsible-disclosure/rd-strip-coord.webp",
  },
] as const;

export function PhotoStripSection() {
  return (
    <section className="w-full">
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:[grid-template-columns:var(--lg-cols)]"
        style={
          {
            "--lg-cols": "434.08fr 333.92fr 333.91fr 434.09fr",
          } as React.CSSProperties
        }
      >
        {stripItems.map((item) => (
          <figure
            key={item.label}
            className="relative h-[280px] w-full overflow-hidden"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <Image
              src={item.image}
              alt={`${item.label} — ${item.caption}`}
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
            <figcaption className="absolute bottom-4 left-5 right-5 z-10 flex flex-col">
              <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#7FF0DD]">
                {item.label}
              </span>
              <span className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-white">
                {item.caption}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
