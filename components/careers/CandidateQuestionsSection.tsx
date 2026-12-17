const QUESTIONS = [
  {
    question: "Can I apply if there are no open roles?",
    answer: (
      <>
        Not at the moment — we only accept applications
        <br className="hidden xl:block" /> for approved, open roles listed on
        this page.
      </>
    ),
    rightCol: false,
  },
  {
    question: "How do I request an accommodation?",
    answer: (
      <>
        Use the recruitment support route. Requests
        <br className="hidden xl:block" /> are handled separately from
        selection
        <br className="hidden xl:block" /> decisions.
      </>
    ),
    rightCol: true,
  },
  {
    question: "How is my information used?",
    answer: (
      <>
        The candidate privacy notice explains what we
        <br className="hidden xl:block" /> collect, why, and how long we keep
        it.
      </>
    ),
    rightCol: false,
  },
  {
    question: (
      <>
        How do I know a message is really from
        <br className="hidden xl:block" /> Zoiko Tech?
      </>
    ),
    answer: (
      <>
        Only trust roles and links on this page. If
        <br className="hidden xl:block" /> something looks suspicious, report it
        before
        <br className="hidden xl:block" /> replying.
      </>
    ),
    rightCol: true,
  },
];

export default function CandidateQuestionsSection() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-[32px]">
        <div className="border-t border-[#D5E8E6] py-[64px] lg:py-[88px] flex flex-col gap-10 lg:flex-row lg:gap-[56px]">
          {/* Left numbered column */}
          <div className="w-full lg:w-[300px] lg:shrink-0 flex flex-col gap-[21.43px]">
            <img
              src="/careers/num-05.svg"
              alt="05"
              width={144}
              height={97}
              className="shrink-0"
            />
            <h2 className="font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
              Candidate
              <br className="hidden lg:block" /> questions
            </h2>
          </div>

          {/* Right 2x2 FAQ grid — row wrappers keep the 2px horizontal rule continuous with zero border-miter notch */}
          <div className="min-w-0 flex-1 flex flex-col">
            <div className="grid grid-cols-1 border-t-2 border-[#012226] md:grid-cols-2">
              {QUESTIONS.slice(0, 2).map((item, idx) => (
                <article
                  key={idx}
                  className={`flex flex-col gap-[6.8px] pt-[23px] ${
                    item.rightCol
                      ? "border-t-2 border-[#012226] pb-[24px] md:border-t-0 md:border-l md:border-l-[#D5E8E6] md:px-[26px]"
                      : "pb-[32px] md:pb-[48.76px] md:pr-[26px]"
                  }`}
                >
                  <h3 className="font-plus-jakarta text-[18px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                    {item.question}
                  </h3>
                  <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#51666A]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid grid-cols-1 border-t-2 border-[#012226] md:grid-cols-2">
              {QUESTIONS.slice(2, 4).map((item, idx) => (
                <article
                  key={idx}
                  className={`flex flex-col gap-[6.8px] pt-[23px] ${
                    item.rightCol
                      ? "border-t-2 border-[#012226] pb-[24px] md:border-t-0 md:border-l md:border-l-[#D5E8E6] md:px-[26px]"
                      : "pb-[32px] md:pb-[68.9px] md:pr-[26px]"
                  }`}
                >
                  <h3 className="font-plus-jakarta text-[18px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                    {item.question}
                  </h3>
                  <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#51666A]">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
