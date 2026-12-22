const lifecycleLabels = [
  {
    label: "GENERALLY AVAILABLE",
    badgeBg: "#E6F6F3",
    badgeText: "#17585C",
    description: "Supported for production use.",
  },
  {
    label: "BETA",
    badgeBg: "#EAF0FF",
    badgeText: "#304C9A",
    description: "For testing; may change.",
  },
  {
    label: "DEPRECATED",
    badgeBg: "#FFF3DA",
    badgeText: "#8A5E00",
    description: "Still works; successor and end date shown.",
  },
  {
    label: "RETIRED",
    badgeBg: "#EEF1F2",
    badgeText: "#51666A",
    description: "No longer available or supported.",
  },
] as const;

export function LifecycleLabelsSection() {
  return (
    <section
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Section Header (#1724:10460) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              LIFECYCLE LABELS
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              What each label means
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Every verified listing shows its lifecycle with effective dates —
            and a migration path when something is deprecated.
          </p>
        </div>

        {/* 4 Lifecycle Cards (#1724:10469) */}
        <div className="mt-[44px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
          {lifecycleLabels.map((item) => (
            <div
              key={item.label}
              className="flex min-h-[126.2px] flex-col rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-5"
            >
              <div>
                <span
                  className="inline-flex items-center gap-[6px] rounded-full px-[10px] py-[5px]"
                  style={{ backgroundColor: item.badgeBg }}
                >
                  <span
                    className="h-[6px] w-[6px] rounded-[3px] shrink-0"
                    style={{ backgroundColor: item.badgeText }}
                  />
                  <span
                    className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em]"
                    style={{ color: item.badgeText }}
                  >
                    {item.label}
                  </span>
                </span>
              </div>

              <p className="pt-[10px] font-[family-name:var(--font-poppins)] text-[14px] leading-[23.1px] text-[#51666A]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
