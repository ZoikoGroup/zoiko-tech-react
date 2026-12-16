"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface OfficeLocation {
  badge: string;
  city: string;
  addressLines: string[];
  image: string;
  imageAlt: string;
  timeZone: string;
  fallbackTime: string;
  tzLabel: string;
  footerNote: string;
}

const OFFICES: OfficeLocation[] = [
  {
    badge: "Global Headquarters",
    city: "Sacramento, California",
    addressLines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95851",
      "United States",
    ],
    image: "/company-contact-us/office-sacramento-hq.webp",
    imageAlt: "Sacramento Global Headquarters exterior",
    timeZone: "America/Los_Angeles",
    fallbackTime: "03:06 GMT-8",
    tzLabel: "GMT-8",
    footerNote: "Corporate office · Not a walk-in or support location",
  },
  {
    badge: "European Headquarters",
    city: "London, United Kingdom",
    addressLines: [
      "167–169 Great Portland Street, 5th Floor",
      "London W1W 5PF",
      "United Kingdom",
    ],
    image: "/company-contact-us/office-london-hq.webp",
    imageAlt: "London European Headquarters cityscape",
    timeZone: "Europe/London",
    fallbackTime: "11:06 GMT",
    tzLabel: "GMT",
    footerNote: "Corporate office · Not a walk-in or support location",
  },
];

function formatOfficeTime(timeZone: string): string {
  const now = new Date();
  const timeStr = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(now);
  const tzPart =
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      timeZoneName: "shortOffset",
    })
      .formatToParts(now)
      .find((part) => part.type === "timeZoneName")?.value || "GMT";
  return `${timeStr} ${tzPart}`;
}

export default function CorporateLocationsSection() {
  const [times, setTimes] = useState<Record<string, string>>({});

  useEffect(() => {
    const updateTimes = () => {
      const next: Record<string, string> = {};
      for (const office of OFFICES) {
        next[office.city] = formatOfficeTime(office.timeZone);
      }
      setTimes(next);
    };
    updateTimes();
    const interval = setInterval(updateTimes, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full py-20 lg:py-24">
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-2">
        {/* Eyebrow */}
        <span className="font-poppins font-semibold text-[12px] uppercase tracking-[0.22em] text-[#1E6E73]">
          Corporate locations
        </span>

        {/* Heading */}
        <h2 className="font-plus-jakarta font-bold text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-[#012226]">
          Where we’re based
        </h2>

        {/* Subtitle */}
        <p className="font-poppins font-normal text-[15px] sm:text-[16px] leading-[26.39px] text-[#51666A] max-w-[640px]">
          These are corporate offices, not walk-in or customer support
          locations. Use the routes above to reach a team.
        </p>

        {/* Two Office Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[22px] pt-[26px]">
          {OFFICES.map((office, idx) => (
            <motion.article
              key={office.city}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="bg-white border border-[#D5E8E6] rounded-[22px] overflow-hidden flex flex-col sm:flex-row"
            >
              {/* Left Office Image */}
              <div
                className="relative w-full sm:w-[200px] h-[220px] sm:h-auto sm:min-h-[296px] shrink-0"
                style={{
                  background:
                    "linear-gradient(139deg, rgba(30, 110, 115, 1) 0%, rgba(1, 34, 38, 1) 100%)",
                }}
              >
                <Image
                  src={office.image}
                  alt={office.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 200px"
                  className="object-cover"
                />
              </div>

              {/* Right Details */}
              <div className="flex-1 px-6 sm:px-[26px] pt-[26px] sm:pt-[29px] pb-[26px] flex flex-col gap-1">
                <span className="inline-flex self-start px-[9px] py-[4px] rounded-full bg-[#DDF4F2] font-poppins font-semibold text-[10.5px] uppercase tracking-[0.14em] text-[#1E6E73]">
                  {office.badge}
                </span>

                <h3 className="pt-2 font-plus-jakarta font-bold text-[22px] leading-[1.12] tracking-[-0.025em] text-[#012226]">
                  {office.city}
                </h3>

                <address className="not-italic font-poppins font-normal text-[15px] leading-[24px] text-[#0B1F22]">
                  {office.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>

                {/* Local Time Row */}
                <div className="flex items-center gap-2 py-2.5">
                  <Image
                    src="/company-contact-us/icon-local-time.svg"
                    alt=""
                    width={16}
                    height={20}
                    className="w-4 h-5 shrink-0"
                  />
                  <span className="font-poppins font-normal text-[14px] leading-[1.65] text-[#51666A]">
                    Local time{" "}
                    <strong className="font-bold text-[#51666A]">
                      {times[office.city] || office.fallbackTime}
                    </strong>
                  </span>
                </div>

                {/* Dashed Note */}
                <div className="border-t border-dashed border-[#D5E8E6] pt-3 mt-auto">
                  <p className="font-poppins font-normal text-[13px] leading-[21.44px] text-[#51666A]">
                    {office.footerNote}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
