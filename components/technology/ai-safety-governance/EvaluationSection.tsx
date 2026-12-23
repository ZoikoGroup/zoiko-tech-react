const RECORD_ROWS = [
  { term: "Test scope", value: "[what was tested]" },
  { term: "Datasets", value: "[source and rights]" },
  { term: "Limitations", value: "[known limits]" },
  { term: "Thresholds", value: "[agreed criteria]" },
  { term: "Results", value: "[outcome vs threshold]" },
  { term: "Reviewer", value: "[role]" },
  { term: "Decision", value: "[approve / revise / stop]" },
  { term: "Date", value: "YYYY-MM-DD" },
];

export default function EvaluationSection() {
  return (
    <section
      id="evaluation"
      className="scroll-mt-40 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Evaluation &amp; assurance
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              The evidence behind every decision
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            An illustrative evidence record. Verified evidence would carry a
            dated source.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-7 lg:grid-cols-[minmax(0,607fr)_minmax(0,741fr)]">
          {/* Left Record Card */}
          <div className="relative rounded-[22px] border border-[#D5E8E6] bg-white p-[26px] shadow-[0_30px_60px_0_rgba(1,34,38,0.1)]">
            <span className="absolute right-[18px] top-[18px] rounded-[6px] bg-[#FFF3DA] px-2.5 py-1 font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A5E00]">
              Illustrative
            </span>

            <h3 className="font-plus-jakarta text-[19px] font-bold text-[#0B1F22]">
              Evaluation record
            </h3>

            <dl className="mt-4 divide-y divide-dashed divide-[#D5E8E6]">
              {RECORD_ROWS.map((row) => (
                <div
                  key={row.term}
                  className="grid grid-cols-[130px_minmax(0,1fr)] gap-3 py-2.5"
                >
                  <dt className="font-poppins text-[14px] text-[#51666A]">
                    {row.term}
                  </dt>
                  <dd className="font-poppins text-[14px] font-semibold text-[#0B1F22]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Engineers Photo */}
          <div
            className="h-[320px] overflow-hidden rounded-[24px] lg:h-[494px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <img
              src="/technology/ai-safety-governance/evaluation-review.webp"
              alt="Engineers reviewing evaluation results"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
