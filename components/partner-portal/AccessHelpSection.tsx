import Link from "next/link";

const HELP_CARDS = [
  {
    image: "/partner-portal/help-cant-sign-in.webp",
    alt: "Partner administrator ready to assist with sign-in",
    title: "Can\u2019t sign in",
    description:
      "Use the recovery option on the sign-in page. If that doesn\u2019t work, ask your partner administrator.",
  },
  {
    image: "/partner-portal/help-lost-device.webp",
    alt: "Smartphone multi-factor authentication device",
    title: "Lost your verification device",
    description:
      "Your administrator can help you reset it after confirming your identity.",
  },
  {
    image: "/partner-portal/help-new-team.webp",
    alt: "Team members collaborating during onboarding",
    title: "New to the team",
    description:
      "Ask your organization\u2019s partner administrator to send you an invitation.",
  },
  {
    image: "/partner-portal/help-leaving-org.webp",
    alt: "Colleagues reviewing access handoff details",
    title: "Leaving your organization",
    description:
      "Your administrator removes your access. Ask them to do it promptly.",
  },
];

export default function AccessHelpSection() {
  return (
    <section id="access-help" className="scroll-mt-24 bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          Access help
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          Trouble getting in?
        </h2>

        <p className="mt-2 font-poppins text-[16px] leading-[26px] text-[#51666A]">
          Most access changes are handled by your organization&rsquo;s partner
          administrator.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HELP_CARDS.map((card) => (
            <article
              key={card.title}
              className="overflow-hidden rounded-[20px] border border-[#D5E8E6] bg-white"
            >
              <img
                src={card.image}
                alt={card.alt}
                className="h-[140px] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
                  {card.title}
                </h3>
                <p className="mt-2 font-poppins text-[14px] leading-[22px] text-[#51666A]">
                  {card.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-[16px] border border-[#D5E8E6] bg-[#EEFAF8] px-5 py-4">
          <img
            src="/partner-portal/icon-info-help.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <p className="font-poppins text-[14.5px] leading-[22px] text-[#0B1F22]">
            Still stuck? Find the right route in{" "}
            <Link
              href="/global-support"
              className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
            >
              Help &amp; Support
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
