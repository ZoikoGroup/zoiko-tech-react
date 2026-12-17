import Link from "next/link";

const TOPICS = [
  {
    icon: "/help-and-support/icon-topic-troubleshooting.svg",
    title: "Troubleshooting",
    description: "Fix common problems step by step.",
  },
  {
    icon: "/help-and-support/icon-topic-setup.svg",
    title: "Setup & configuration",
    description: "Get started and configure features.",
  },
  {
    icon: "/help-and-support/icon-topic-billing.svg",
    title: "Billing guidance",
    description: "Understand invoices and payment questions.",
  },
  {
    icon: "/help-and-support/icon-topic-account.svg",
    title: "Account & access",
    description: "Sign-in, permissions and account settings.",
  },
  {
    icon: "/help-and-support/icon-topic-privacy.svg",
    title: "Privacy & security",
    description: "Protect your data and account.",
  },
  {
    icon: "/help-and-support/icon-topic-developer.svg",
    title: "Developer topics",
    description: "APIs, SDKs and integrations.",
  },
];

export default function BrowseTopicSection() {
  return (
    <section id="browse-by-topic" className="scroll-mt-24 bg-white py-[56px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          Browse by topic
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          Help by topic
        </h2>

        <p className="mt-2 max-w-[740px] font-poppins text-[16px] leading-[26px] text-[#51666A]">
          Topics fill in as reviewed guides are published. Until then, each one
          points you to the right route.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((topic) => (
            <article
              key={topic.title}
              className="flex items-start gap-4 rounded-[20px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[14px] border border-[#D5E8E6] bg-[#EEFAF8]">
                <img
                  src={topic.icon}
                  alt=""
                  width={20}
                  height={20}
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
                  {topic.title}
                </h3>
                <p className="mt-1 font-poppins text-[14px] leading-[22px] text-[#51666A]">
                  {topic.description}
                </p>
                <p className="mt-2.5 font-poppins text-[13.5px] leading-[1.65em] text-[#51666A]">
                  <span className="font-semibold text-[#1E6E73]">
                    No guides yet &mdash;{" "}
                  </span>
                  <Link
                    href="/company-contact-us"
                    className="font-medium text-[#1E6E73] underline-offset-2 hover:underline"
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
