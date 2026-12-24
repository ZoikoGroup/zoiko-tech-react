import Image from "next/image";
import Link from "next/link";

const helpPaths = [
  {
    title: "Product & platform help",
    description: "Guides for using Zoiko Tech platforms.",
    cta: "Browse platforms",
    href: "#browse-platform",
    image: "/help-support/hs-path-platform.webp",
    icon: "/help-support/hs-path-icon-1.svg",
  },
  {
    title: "Technical & developer help",
    description: "API references and integration guidance.",
    cta: "Go to API & SDK Docs",
    href: "/api-sdk-docs",
    image: "/help-support/hs-path-dev.webp",
    icon: "/help-support/hs-path-icon-2.svg",
  },
  {
    title: "Account & billing guidance",
    description: "Understand invoices, access and settings.",
    cta: "Browse topics",
    href: "#browse-topic",
    image: "/help-support/hs-path-billing.webp",
    icon: "/help-support/hs-path-icon-3.svg",
  },
  {
    title: "System Status",
    description: "Check whether there’s a current service issue.",
    cta: "View System Status",
    href: "/status",
    image: "/help-support/hs-path-status.webp",
    icon: "/help-support/hs-path-icon-4.svg",
  },
  {
    title: "Security & trust",
    description: "Security information and vulnerability reporting.",
    cta: "Go to Security",
    href: "/security",
    image: "/help-support/hs-path-security.webp",
    icon: "/help-support/hs-path-icon-5.svg",
  },
  {
    title: "Contact Support",
    description: "Still stuck? Send a support request.",
    cta: "Go to Contact Support",
    href: "/contact-us",
    image: "/help-support/hs-path-contact.webp",
    icon: "/help-support/hs-path-icon-6.svg",
  },
] as const;

export function HelpPathsSection() {
  return (
    <section id="where-to-start" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1809:4151) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Where to start
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Choose your help path
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Six routes that cover most questions. Each one leads to its
            authoritative destination.
          </p>
        </div>

        {/* 6 Featured Photo Overlay Cards (#1809:4163) */}
        <div className="mt-[44px] grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {helpPaths.map((path) => (
            <Link
              key={path.title}
              href={path.href}
              className="group relative flex h-[260px] flex-col justify-end overflow-hidden rounded-[24px] bg-[#012226]"
              style={{
                background:
                  "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
              }}
            >
              <Image
                src={path.image}
                alt={path.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 379px"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0, 20, 21, 0.1) 20%, rgba(0, 20, 21, 0.92) 100%)",
                }}
              />

              <div className="relative z-10 flex flex-col items-start p-[22px]">
                <span className="grid h-[46px] w-[46px] place-items-center rounded-[12px] bg-[#F2E2A8]">
                  <Image
                    src={path.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </span>

                <h3 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[21px] font-bold leading-[23.52px] tracking-[-0.025em] text-white">
                  {path.title}
                </h3>

                <p className="pt-1 font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#C4D9D7]">
                  {path.description}
                </p>

                <div className="flex items-center gap-[6px] pt-[10px]">
                  <span className="font-[family-name:var(--font-poppins)] text-[14px] font-semibold leading-[23.1px] text-[#2FE0C8]">
                    {path.cta}
                  </span>
                  <Image
                    src="/help-support/hs-arrow-right-mint-20.svg"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
