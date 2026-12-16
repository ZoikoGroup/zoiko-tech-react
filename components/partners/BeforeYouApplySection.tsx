const FAQS = [
  {
    question: "Does submitting the form make\nme a partner?",
    answer:
      "No. It starts a conversation. Any partnership is\nconfirmed only in a formal agreement.",
  },
  {
    question: "Who can apply?",
    answer:
      "Organizations exploring technology, channel\nor strategic collaboration that fits one of our\nthree paths.",
  },
  {
    question: "What happens to my\ninformation?",
    answer:
      "Business contact details are used only to\nevaluate the partnership and follow up, as\ndescribed in the partner privacy notice.",
  },
  {
    question: "Can I check the status of my\nenquiry?",
    answer:
      "If there’s potential fit, our team will be in\ntouch through the contact details you\nprovided.",
  },
  {
    question: "Do you offer reseller rights or\nleads?",
    answer:
      "Nothing on this page offers reseller\nauthorization, leads, revenue or territory\nrights.",
  },
  {
    question: "Should I send documents?",
    answer:
      "No — please don’t upload or send sensitive\ndocuments through this page.",
  },
];

export default function BeforeYouApplySection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[40px] px-6 sm:px-[32px]">
        <div className="flex flex-col gap-[10px]">
          <span className="pb-[1px] font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
            Answers
          </span>
          <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#012226] sm:text-[42px] sm:leading-[47px]">
            Before you apply
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3">
          {FAQS.map((item) => (
            <article
              key={item.question}
              className="relative flex min-h-[167.83px] flex-col gap-[6.96px] rounded-[20px] border border-[#D5E8E6] bg-white px-[24px] pt-[23px] pb-[24px] shadow-[0px_10px_20px_0px_rgba(0,0,0,0.10)]"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[24px] top-[13px] font-plus-jakarta text-[46px] font-extrabold leading-[46px] text-[#DDF4F2] select-none"
              >
                Q
              </span>

              <h3 className="relative z-10 max-w-[282px] whitespace-pre-line font-poppins text-[17px] font-semibold leading-[1.12] text-[#0B1F22]">
                {item.question}
              </h3>

              <p className="relative z-10 whitespace-pre-line font-poppins text-[14.5px] font-normal leading-[23.93px] text-[#51666A]">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
