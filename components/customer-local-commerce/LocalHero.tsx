"use client";

import {
  ArrowRight,
  HeartHandshake,
  MessageSquare,
  ShoppingBag,
  Store,
} from "lucide-react";

const FEATURE_PILLS = [
  {
    id: "local-presence",
    label: "Local presence",
    icon: Store,
  },
  {
    id: "customer-engagement",
    label: "Customer engagement",
    icon: MessageSquare,
  },
  {
    id: "commerce-coordination",
    label: "Commerce coordination",
    icon: ShoppingBag,
  },
  {
    id: "service-experience",
    label: "Service experience",
    icon: HeartHandshake,
  },
] as const;

export default function LocalHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#062325] text-white"
      aria-label="Customer and Local Commerce"
    >
      {/* Right-side background image with seamless left fade */}
      <div className="pointer-events-none absolute inset-0 lg:left-[44%]">
        <img
          src="/local/1.png"
          alt="Local business staff assisting a customer at a point-of-sale counter"
          className="h-full w-full object-cover object-center"
        />
        {/* Smooth gradient blend into the dark teal left panel */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#062325] via-[#062325]/65 to-transparent lg:via-[#062325]/25"
          aria-hidden="true"
        />
        {/* Subtle bottom and mobile readability overlay */}
        <div
          className="absolute inset-0 bg-[#062325]/70 lg:bg-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 py-16 sm:px-10 md:py-20 lg:px-14 lg:py-24">
        <div className="max-w-[540px]">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#B7D4D3]">
            <Store
              className="h-3.5 w-3.5 shrink-0 text-[#5EEAD4]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>SOLUTIONS</span>
            <span className="text-[#5EEAD4]/80" aria-hidden="true">
              &bull;
            </span>
            <span>FOR BUSINESSES</span>
          </div>

          {/* Heading */}
          <h1 className="text-[40px] font-bold leading-[1.06] tracking-[-0.025em] sm:text-[50px] lg:text-[56px]">
            <span className="block text-white">Customer &amp;</span>
            <span className="block text-[#67E8DC]">Local Commerce</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 max-w-[490px] text-[15px] leading-[1.6] text-[#C8DDDD] sm:text-[16px]">
            Help customers find, engage with and buy from local businesses
            &mdash; and connect what happens in the storefront with the service
            that follows.
          </p>

          {/* Disclaimer */}
          <p className="mt-4 max-w-[470px] text-[12px] leading-[1.55] text-[#8DA9A8]">
            For business decision-makers evaluating fit. Capabilities are
            illustrative until confirmed; this page doesn&apos;t take orders or
            process payments.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#14B8A6] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(20,184,166,0.28)] transition-colors duration-200 hover:bg-[#0D9488] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#062325]"
            >
              <span>Discuss your commerce needs</span>
              <ArrowRight
                className="h-4 w-4 shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>

            <a
              href="#"
              className="inline-flex items-center justify-center rounded-[8px] border border-white/25 bg-[#092B2D]/60 px-5 py-3 text-[13px] font-semibold text-white backdrop-blur-[2px] transition-colors duration-200 hover:border-white/45 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#062325]"
            >
              Explore the customer journey
            </a>
          </div>

          {/* Feature Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2.5">
            {FEATURE_PILLS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.id}
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#123133]/75 px-3.5 py-2 text-[12px] font-medium text-[#D2E3E2] backdrop-blur-sm transition-colors duration-200 hover:border-white/30 hover:bg-[#194042]/90"
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-[#E08A7B]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
