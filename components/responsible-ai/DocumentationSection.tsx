import Image from "next/image";

const publishedRecords = [
  {
    title: "Responsible AI policy",
    icon: "/responsible-ai/rai-doc-policy.svg",
  },
  {
    title: "Methodology summaries",
    icon: "/responsible-ai/rai-doc-method.svg",
  },
  {
    title: "Model-use notices",
    icon: "/responsible-ai/rai-doc-notices.svg",
  },
] as const;

const recordFields = ["Version", "Owner", "Scope", "Expiry"] as const;

export function DocumentationSection() {
  return (
    <section id="documentation" className="w-full bg-white py-[50px]">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        {/* Top Heading Split (#1746:13732) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Documentation &amp; evidence
            </p>
            <h2 className="pt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Published records
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Each record will show its version, owner, scope and expiry. None
            are published yet.
          </p>
        </div>

        {/* 3 Published Record Placeholder Cards (#1746:13741) */}
        <div className="mt-[44px] grid grid-cols-1 gap-4 md:grid-cols-3">
          {publishedRecords.map((record) => (
            <article
              key={record.title}
              className="flex flex-col gap-2 rounded-[18px] border-[0.8px] border-[#D5E8E6] bg-white p-5 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            >
              <div className="flex items-center gap-[10px]">
                <Image
                  src={record.icon}
                  alt=""
                  width={20}
                  height={20}
                  aria-hidden="true"
                />
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[17px] font-bold leading-[19.04px] tracking-[-0.025em] text-[#0B1F22]">
                  {record.title}
                </h3>
              </div>

              <dl className="grid grid-cols-[52px_minmax(0,1fr)] gap-x-3 gap-y-1">
                {recordFields.map((field) => (
                  <div key={field} className="contents">
                    <dt className="font-[family-name:var(--font-poppins)] text-[13px] font-semibold leading-[21.45px] text-[#0B1F22]">
                      {field}
                    </dt>
                    <dd className="font-[family-name:var(--font-poppins)] text-[13px] leading-[21.45px] text-[#51666A]">
                      —
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-1">
                <span className="inline-flex w-full items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] shrink-0 rounded-[3px] bg-[#51666A]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                    Not yet published
                  </span>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
