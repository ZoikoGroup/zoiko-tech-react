import Image from "next/image";
import Link from "next/link";

const FAQ_ITEMS = [
  {
    question: "Can I submit a request today?",
    answer:
      "Not yet. Submission is temporarily unavailable; nothing you enter is sent.",
  },
  {
    question: "How long until I get a reply?",
    answer: "No response time is promised on this page.",
  },
  {
    question: "Can I attach screenshots?",
    answer: "Attachments aren’t enabled for this route yet.",
  },
  {
    question: "Where do I report a security issue?",
    answer: "Use Responsible Disclosure, not support.",
  },
  {
    question: "Is there phone or chat support?",
    answer: "No phone or live chat is offered here.",
  },
  {
    question: "Where do I sign in?",
    answer: "There’s no customer sign-in on this page.",
  },
];

const PORTAL_CARDS = [
  {
    eyebrow: "Support & portals · 01",
    title: "Help & Support",
    description: "Human-readable support entry point.",
    cta: "Go to Help & Support",
    href: "/help-support",
    image: "/contact-support/cs-nav-help.webp",
  },
  {
    eyebrow: "Support & portals · 02",
    title: "Partner Portal",
    description: "Approved partner access.",
    cta: "Go to Partner Portal",
    href: "/partners",
    image: "/contact-support/cs-nav-partner.webp",
  },
  {
    eyebrow: "Support & portals · 03",
    title: "System Status",
    description: "Service health and incidents.",
    cta: "Go to System Status",
    href: "/status",
    image: "/contact-support/cs-nav-status.webp",
  },
  {
    eyebrow: "Support & portals · 04",
    title: "Contact Support",
    description: "Support request route.",
    cta: "You are here",
    href: null,
    image: "/contact-support/cs-nav-contact.webp",
  },
];

export function FaqAndPortalsSection() {
  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase leading-[19.55px] tracking-[0.18em] text-[#51666A]">
              FAQ
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Contact questions
            </h2>
          </div>
          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Short answers about how requests work.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-4 md:grid-cols-2">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.question}
              className="rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-[22px]"
            >
              <div className="flex items-start gap-[10px]">
                <img
                  src="/contact-support/cs-faq-icon.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="mt-[2px] h-5 w-5 shrink-0"
                />
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#0B1F22]">
                  {item.question}
                </h3>
              </div>
              <p className="pt-2 pl-[30px] font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-[56px]">
          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {PORTAL_CARDS.map((card) => {
              const isCurrent = card.href === null;

              const content = (
                <>
                  <div className="relative h-[140px] w-full shrink-0 overflow-hidden bg-[#012226]">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 296px"
                      className="object-cover"
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(1, 34, 38, 0.05) 0%, rgba(1, 34, 38, 0.55) 100%)",
                      }}
                    />
                  </div>

                  <div
                    className={`flex flex-1 flex-col justify-between p-[22px] ${
                      isCurrent ? "bg-[#EEFAF8]" : "bg-white"
                    }`}
                  >
                    <div>
                      <p className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-[15.75px] tracking-[0.14em] text-[#51666A]">
                        {card.eyebrow}
                      </p>
                      <h3 className="mt-1.5 font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold leading-[20.16px] tracking-[-0.025em] text-[#0B1F22]">
                        {card.title}
                      </h3>
                      <p className="mt-2 font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#51666A]">
                        {card.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-1.5 font-[family-name:var(--font-poppins)] text-[13px] font-semibold leading-[19.5px] text-[#00737C]">
                      <span>{card.cta}</span>
                      {!isCurrent && (
                        <img
                          src="/contact-support/cs-arrow-right-16.svg"
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      )}
                    </div>
                  </div>
                </>
              );

              if (isCurrent) {
                return (
                  <div
                    key={card.title}
                    className="flex min-h-[316px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-dashed border-[#D5E8E6] bg-[#EEFAF8]"
                  >
                    {content}
                  </div>
                );
              }

              return (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group flex min-h-[316px] flex-col overflow-hidden rounded-[20px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {content}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
