const TRIGGERS = [
  {
    icon: "/technology/ai-safety-governance/icon-trigger-1.svg",
    title: "Model change",
    detail: "a new model or version",
  },
  {
    icon: "/technology/ai-safety-governance/icon-trigger-2.svg",
    title: "Data change",
    detail: "new data sources or uses",
  },
  {
    icon: "/technology/ai-safety-governance/icon-trigger-3.svg",
    title: "Purpose change",
    detail: "a new use for an existing system",
  },
  {
    icon: "/technology/ai-safety-governance/icon-trigger-4.svg",
    title: "Incident",
    detail: "something went wrong",
  },
  {
    icon: "/technology/ai-safety-governance/icon-trigger-5.svg",
    title: "Exception",
    detail: "a policy exception needs approval",
  },
  {
    icon: "/technology/ai-safety-governance/icon-trigger-6.svg",
    title: "Rollback",
    detail: "return to the last approved state",
  },
];

export default function ChangeControlSection() {
  return (
    <section
      className="py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-[32px]">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Policy &amp; change control
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              When re-evaluation is triggered
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Changes don&rsquo;t slip through &mdash; each trigger returns the use
            case to evaluation.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center gap-5 lg:grid-cols-2">
          <div
            className="h-[300px] overflow-hidden rounded-[24px] lg:h-[453px]"
            style={{
              background:
                "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
            }}
          >
            <img
              src="/technology/ai-safety-governance/change-control-review.webp"
              alt="Reviewing policy documents"
              className="h-full w-full object-cover"
            />
          </div>

          <ul className="space-y-2.5">
            {TRIGGERS.map((trigger) => (
              <li
                key={trigger.title}
                className="flex items-center gap-3 rounded-[14px] border border-[#D5E8E6] bg-white px-4 py-4"
              >
                <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] bg-[#EEFAF8]">
                  <img
                    src={trigger.icon}
                    alt=""
                    width={18}
                    height={18}
                  />
                </div>
                <p className="font-poppins text-[14.5px] leading-[23.92px] text-[#0B1F22]">
                  <strong className="font-bold">{trigger.title}</strong>{" "}
                  <span className="font-normal">&mdash; {trigger.detail}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
