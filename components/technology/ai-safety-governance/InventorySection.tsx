const INVENTORY_FIELDS = [
  { key: "OWNER", value: "Accountable person" },
  { key: "PURPOSE", value: "What it\u2019s used for" },
  { key: "MODEL / VERSION", value: "Which model, which version" },
  { key: "DATA", value: "Inputs and their rights" },
  { key: "VENDORS", value: "Third parties involved" },
  { key: "JURISDICTION", value: "Where it operates" },
  { key: "RISK CLASS", value: "Reviewed classification" },
  { key: "REVIEW DATE", value: "Next scheduled review" },
];

export default function InventorySection() {
  return (
    <section className="relative overflow-hidden bg-[#001415] py-[50px]">
      <img
        src="/technology/ai-safety-governance/inventory-bg-texture.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-[32px]">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p
              className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2] sm:text-[17px]"
              style={{ color: "#A9C4C2" }}
            >
              Model &amp; use-case inventory
            </p>
            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              What every inventory entry records
            </h2>
          </div>

          <p
            className="font-poppins text-[16px] leading-[28.05px] text-[#A9C4C2] sm:text-[17px]"
            style={{ color: "#A9C4C2" }}
          >
            Conceptual metadata fields &mdash; no real inventory is shown.
          </p>
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-[10px] sm:grid-cols-2 lg:grid-cols-4">
          {INVENTORY_FIELDS.map((field) => (
            <div
              key={field.key}
              className="rounded-[14px] border border-[#2FE0C8]/[0.22] bg-white/[0.04] px-[16px] py-[14px]"
            >
              <dt
                className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#2FE0C8]"
                style={{ color: "#2FE0C8" }}
              >
                {field.key}
              </dt>
              <dd
                className="mt-1 font-poppins text-[13.5px] leading-[22.27px] text-[#A9C4C2]"
                style={{ color: "#A9C4C2" }}
              >
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
