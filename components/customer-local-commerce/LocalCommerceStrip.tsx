"use client";

const STRIP_ITEMS = [
  {
    id: "storefront",
    eyebrow: "STOREFRONT",
    title: "Local and visible",
    image: "/local/14.png",
    alt: "Curated local retail storefront interior",
  },
  {
    id: "mobile",
    eyebrow: "MOBILE",
    title: "Found on the go",
    image: "/local/15.png",
    alt: "Shopper carrying local store bags on a street",
  },
  {
    id: "fulfillment",
    eyebrow: "FULFILLMENT",
    title: "Ready when promised",
    image: "/local/16.png",
    alt: "Order package being handed to a customer",
  },
  {
    id: "service",
    eyebrow: "SERVICE",
    title: "Support that follows",
    image: "/local/17.png",
    alt: "Support team members assisting customers on laptops",
  },
] as const;

export default function LocalCommerceStrip() {
  return (
    <section
      className="w-full bg-[#062325]"
      aria-label="Local commerce pillars"
    >
      <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {STRIP_ITEMS.map((item) => (
          <article
            key={item.id}
            className="group relative h-[220px] w-full overflow-hidden bg-[#062325] sm:h-[240px] lg:h-[260px]"
          >
            <img
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#041416]/90 via-[#041416]/25 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#5EEAD4]">
                {item.eyebrow}
              </p>
              <h3 className="mt-1 text-[16px] font-semibold leading-[1.3] text-white sm:text-[17px]">
                {item.title}
              </h3>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
