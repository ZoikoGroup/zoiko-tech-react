"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export interface ContactRouteItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  tagIcon: string;
  tagLabel: string;
  email: string;
  responseNote: string;
  actionHref?: string;
  actionLabel?: string;
  isShortForm?: boolean;
}

const CONTACT_ROUTES: ContactRouteItem[] = [
  {
    id: "enterprise-sales",
    number: "01",
    title: "Enterprise Sales",
    description: "Pricing, demos and enterprise solutions.",
    icon: "/company-contact-us/route-enterprise-sales.svg",
    tagIcon: "/company-contact-us/route-tag-team.svg",
    tagLabel: "Takes you to the team",
    email: "sales@zoikotech.com",
    responseNote:
      "Connect with our enterprise solutions team for custom pricing, architecture reviews, and product demonstrations.",
    actionHref: "/product-demo",
    actionLabel: "Request a product demo",
  },
  {
    id: "general-inquiries",
    number: "02",
    title: "General Inquiries",
    description: "Corporate questions that don’t fit another route.",
    icon: "/company-contact-us/route-general-inquiries.svg",
    tagIcon: "/company-contact-us/route-tag-form.svg",
    tagLabel: "Short form",
    email: "info@zoikotech.com",
    responseNote:
      "Send a short message to our corporate desk. Please do not include passwords, one-time codes, or payment details.",
    isShortForm: true,
  },
  {
    id: "media",
    number: "03",
    title: "Media",
    description: "Journalists and media organizations.",
    icon: "/company-contact-us/route-media.svg",
    tagIcon: "/company-contact-us/route-tag-team.svg",
    tagLabel: "Takes you to the team",
    email: "press@zoikotech.com",
    responseNote:
      "Press enquiries, executive interview requests, and official media kit access via our Media Center.",
    actionHref: "/media-center",
    actionLabel: "Visit Media Center",
  },
  {
    id: "developer-support",
    number: "04",
    title: "Developer Support",
    description: "APIs, SDKs and integration help.",
    icon: "/company-contact-us/route-developer-support.svg",
    tagIcon: "/company-contact-us/route-tag-team.svg",
    tagLabel: "Takes you to the team",
    email: "developers@zoikotech.com",
    responseNote:
      "Technical documentation, SDK references, API status, and integration assistance for engineering teams.",
    actionHref: "/developer-portal",
    actionLabel: "Open Developer Portal",
  },
  {
    id: "security",
    number: "05",
    title: "Security",
    description: "Report a vulnerability or security concern.",
    icon: "/company-contact-us/route-security.svg",
    tagIcon: "/company-contact-us/route-tag-team.svg",
    tagLabel: "Takes you to the team",
    email: "security@zoikotech.com",
    responseNote:
      "Report security vulnerabilities responsibly. Never send exploit payloads or sensitive credentials through general forms.",
    actionHref: "/cybersecurity-protection",
    actionLabel: "View Security & Disclosure",
  },
];

const SECONDARY_PILLS = [
  {
    label: "Existing customer? Help & Support",
    icon: "/company-contact-us/pill-help-support.svg",
    href: "/global-support",
  },
  {
    label: "Careers",
    icon: "/company-contact-us/pill-careers.svg",
    href: "/about-us",
  },
  {
    label: "Partners",
    icon: "/company-contact-us/pill-partners.svg",
    href: "/supplier",
  },
  {
    label: "Privacy rights",
    icon: "/company-contact-us/pill-privacy-rights.svg",
    href: "/privacy-policy",
  },
];

export default function ChooseRouteSection() {
  const [activeRouteId, setActiveRouteId] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    topic: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleSelectRoute = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setActiveRouteId(customEvent.detail);
        setSubmitted(false);
      }
    };
    window.addEventListener("zoiko:select-route", handleSelectRoute);
    return () => {
      window.removeEventListener("zoiko:select-route", handleSelectRoute);
    };
  }, []);

  const activeRoute = CONTACT_ROUTES.find((r) => r.id === activeRouteId) || null;

  const handleCardClick = (id: string) => {
    setActiveRouteId((prev) => (prev === id ? null : id));
    setSubmitted(false);
  };

  const handleShortFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: "", email: "", topic: "", message: "" });
  };

  return (
    <section
      id="choose-a-route"
      className="relative z-10 w-full -mt-12 sm:-mt-14 scroll-mt-24"
    >
      <div className="max-w-[1240px] w-full mx-auto px-4 sm:px-8 flex flex-col gap-[14px]">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-poppins font-semibold text-[13px] uppercase tracking-[-0.025em] text-[#012226]">
            Choose a route
          </h2>
          <span className="font-poppins font-semibold text-[13px] uppercase tracking-[0.14em] text-[#1E6E73]">
            5 routes
          </span>
        </div>

        {/* 5 Route Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {CONTACT_ROUTES.map((route, idx) => {
            const isActive = activeRouteId === route.id;
            return (
              <motion.button
                key={route.id}
                type="button"
                onClick={() => handleCardClick(route.id)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                aria-expanded={isActive}
                className={`group text-left bg-white rounded-[18px] p-[21px] pt-[23px] min-h-[225px] flex flex-col justify-between transition-all duration-200 cursor-pointer shadow-[0_18px_40px_0_rgba(1,34,38,0.12)] border ${
                  isActive
                    ? "border-[#1E6E73] ring-2 ring-[#2FE0C8]/50 -translate-y-1"
                    : "border-[#D5E8E6] hover:border-[#1E6E73] hover:-translate-y-0.5"
                }`}
              >
                <div>
                  <span className="block font-plus-jakarta font-extrabold text-[13px] tracking-[0.1em] text-[#51666A]">
                    {route.number}
                  </span>

                  <div className="w-[46px] h-[46px] rounded-[12px] bg-[#DDF4F2] flex items-center justify-center mt-2">
                    <Image
                      src={route.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="w-6 h-6"
                    />
                  </div>

                  <h3 className="font-plus-jakarta font-bold text-[18px] leading-snug text-[#012226] mt-2.5">
                    {route.title}
                  </h3>

                  <p className="font-poppins font-normal text-[13.5px] leading-[19.56px] text-[#51666A] mt-1">
                    {route.description}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 pt-4">
                  <Image
                    src={route.tagIcon}
                    alt=""
                    width={14}
                    height={14}
                    className="w-[14px] h-[14px] shrink-0"
                  />
                  <span className="font-poppins font-semibold text-[11px] uppercase tracking-[0.12em] text-[#1E6E73]">
                    {route.tagLabel}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Route Detail / General Inquiries Short Form (shown when a route is selected) */}
        {activeRoute && (
          <div className="mt-2 bg-white border border-[#1E6E73]/30 rounded-[20px] shadow-[0_18px_40px_0_rgba(1,34,38,0.10)] p-6 sm:p-8 transition-all">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#D5E8E6] pb-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-[12px] bg-[#DDF4F2] flex items-center justify-center shrink-0">
                  <Image
                    src={activeRoute.icon}
                    alt=""
                    width={22}
                    height={22}
                    className="w-[22px] h-[22px]"
                  />
                </div>
                <div>
                  <span className="font-plus-jakarta font-extrabold text-[11px] tracking-[0.12em] uppercase text-[#1E6E73]">
                    Route {activeRoute.number}
                  </span>
                  <h3 className="font-plus-jakarta font-bold text-[22px] text-[#012226]">
                    {activeRoute.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveRouteId(null)}
                className="font-poppins font-medium text-[13px] text-[#51666A] hover:text-[#012226] px-3 py-1.5 rounded-lg border border-[#D5E8E6] cursor-pointer"
              >
                Close
              </button>
            </div>

            {activeRoute.isShortForm ? (
              submitted ? (
                <div className="bg-[#EEFAF8] border border-[#BFD6D3] rounded-[14px] p-5 text-[#012226] font-poppins text-[14.5px]">
                  Thank you — your general inquiry has been prepared for our
                  corporate team. You can also reach us directly at{" "}
                  <a
                    href={`mailto:${activeRoute.email}`}
                    className="font-semibold underline text-[#1E6E73]"
                  >
                    {activeRoute.email}
                  </a>
                  .
                </div>
              ) : (
                <form
                  onSubmit={handleShortFormSubmit}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <p className="sm:col-span-2 font-poppins text-[14.5px] text-[#51666A]">
                    {activeRoute.responseNote}
                  </p>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="h-[48px] bg-[#F7FBFA] border border-[#BFD6D3] focus:border-[#1E6E73] rounded-[10px] px-4 font-poppins text-[14.5px] text-[#0B1F22] outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="h-[48px] bg-[#F7FBFA] border border-[#BFD6D3] focus:border-[#1E6E73] rounded-[10px] px-4 font-poppins text-[14.5px] text-[#0B1F22] outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Subject or topic"
                    value={formState.topic}
                    onChange={(e) =>
                      setFormState({ ...formState, topic: e.target.value })
                    }
                    className="sm:col-span-2 h-[48px] bg-[#F7FBFA] border border-[#BFD6D3] focus:border-[#1E6E73] rounded-[10px] px-4 font-poppins text-[14.5px] text-[#0B1F22] outline-none"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="How can our corporate team help? (Do not include passwords, codes, or card details.)"
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    className="sm:col-span-2 bg-[#F7FBFA] border border-[#BFD6D3] focus:border-[#1E6E73] rounded-[10px] p-4 font-poppins text-[14.5px] text-[#0B1F22] outline-none resize-y"
                  />
                  <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-poppins text-[13px] text-[#51666A]">
                      Direct email:{" "}
                      <a
                        href={`mailto:${activeRoute.email}`}
                        className="font-semibold underline text-[#1E6E73]"
                      >
                        {activeRoute.email}
                      </a>
                    </span>
                    <button
                      type="submit"
                      className="h-[46px] px-6 rounded-[10px] bg-[#1E6E73] hover:bg-[#17575B] text-white font-poppins font-semibold text-[14.5px] inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <span>Send inquiry</span>
                      <Image
                        src="/company-contact-us/icon-arrow-right.svg"
                        alt=""
                        width={16}
                        height={16}
                      />
                    </button>
                  </div>
                </form>
              )
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1.5">
                  <p className="font-poppins text-[14.5px] leading-[1.6] text-[#51666A] max-w-[680px]">
                    {activeRoute.responseNote}
                  </p>
                  <p className="font-poppins text-[14px] text-[#012226]">
                    Team email:{" "}
                    <a
                      href={`mailto:${activeRoute.email}`}
                      className="font-semibold underline text-[#1E6E73]"
                    >
                      {activeRoute.email}
                    </a>
                  </p>
                </div>
                {activeRoute.actionHref && activeRoute.actionLabel && (
                  <Link
                    href={activeRoute.actionHref}
                    className="h-[46px] px-5 rounded-[10px] bg-[#1E6E73] hover:bg-[#17575B] text-white font-poppins font-semibold text-[14px] inline-flex items-center justify-center gap-2 shrink-0 transition-colors"
                  >
                    <span>{activeRoute.actionLabel}</span>
                    <Image
                      src="/company-contact-us/icon-arrow-right.svg"
                      alt=""
                      width={16}
                      height={16}
                    />
                  </Link>
                )}
              </div>
            )}
          </div>
        )}

        {/* Something else? Pills Row */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <span className="font-poppins font-normal text-[14.5px] leading-[23.93px] text-[#51666A] mr-1">
            Something else?
          </span>

          {SECONDARY_PILLS.map((pill) => (
            <Link
              key={pill.label}
              href={pill.href}
              className="h-[44px] px-4 rounded-full bg-white border border-[#D5E8E6] hover:border-[#1E6E73] inline-flex items-center gap-2 transition-colors"
            >
              <Image
                src={pill.icon}
                alt=""
                width={16}
                height={16}
                className="w-4 h-4 shrink-0"
              />
              <span className="font-poppins font-semibold text-[14px] leading-[1.65] text-[#012226]">
                {pill.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
