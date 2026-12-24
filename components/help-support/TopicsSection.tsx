import Image from "next/image";
import Link from "next/link";

const topics = [
  {
    title: "Troubleshooting",
    description: "Fix common problems step by step.",
    image: "/help-support/hs-topic-troubleshoot.webp",
    icon: "/help-support/hs-topic-icon-1.svg",
  },
  {
    title: "Setup & configuration",
    description: "Get started and configure features.",
    image: "/help-support/hs-topic-setup.webp",
    icon: "/help-support/hs-topic-icon-2.svg",
  },
  {
    title: "Billing guidance",
    description: "Understand invoices and payment questions.",
    image: "/help-support/hs-topic-billing.webp",
    icon: "/help-support/hs-topic-icon-3.svg",
  },
  {
    title: "Account & access",
    description: "Sign-in, permissions and account settings.",
    image: "/help-support/hs-topic-account.webp",
    icon: "/help-support/hs-topic-icon-4.svg",
  },
  {
    title: "Privacy & security",
    description: "Protect your data and account.",
    image: "/help-support/hs-topic-privacy.webp",
    icon: "/help-support/hs-topic-icon-5.svg",
  },
  {
    title: "Developer topics",
    description: "APIs, SDKs and integrations.",
    image: "/help-support/hs-topic-dev.webp",
    icon: "/help-support/hs-topic-icon-6.svg",
  },
] as const;

export function TopicsSection() {
  return (
    <section id="browse-topic" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1809:4402) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Browse by topic
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Common help topics
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Topics are shown so you can see how help will be organized. No
            articles are published yet.
          </p>
        </div>

        {/* 6 Split Topic Cards (#1809:4411) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {topics.map((topic) => (
            <article
              key={topic.title}
              className="grid grid-cols-1 overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] sm:min-h-[141.6px] sm:grid-cols-[120px_minmax(0,1fr)]"
            >
              <div
                className="relative h-[140px] w-full overflow-hidden sm:h-full"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <Image
                  src={topic.image}
                  alt={topic.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 120px"
                  className="object-cover"
                />
                <div className="absolute left-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-[10px] bg-white shadow-sm">
                  <Image
                    src={topic.icon}
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[6px] p-[18px]">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#0B1F22]">
                  {topic.title}
                </h3>
                <p className="font-[family-name:var(--font-poppins)] text-[13.5px] leading-[22.27px] text-[#51666A]">
                  {topic.description}
                </p>
                <p className="mt-auto pt-1 font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                  No guides yet —{" "}
                  <Link
                    href="/contact-us"
                    className="font-semibold text-[#1E6E73] underline underline-offset-2 hover:text-[#0F4248]"
                  >
                    Contact Support
                  </Link>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
