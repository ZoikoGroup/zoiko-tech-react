import Link from "next/link";

const catalogProducts = [
  { code: "ZA", name: "Zoiko AI" },
  { code: "ZN", name: "ZoikoNex" },
  { code: "ZA", name: "ZoikoAssure" },
  { code: "ZP", name: "ZoikoPay" },
  { code: "ZR", name: "Zoiko Remit" },
  { code: "ZP", name: "Zoiko Payroll" },
  { code: "ZB", name: "Zoiko Billing" },
  { code: "ZT", name: "ZoikoTime" },
  { code: "ZS", name: "Zoiko Sema" },
  { code: "ZV", name: "ZoikoVertex" },
  { code: "ZA", name: "Zoiko Arc" },
  { code: "ZL", name: "Zoiko Local" },
] as const;

type ReferenceCatalogSectionProps = {
  selectedProduct: string;
  searchQuery: string;
  onResetFilters: () => void;
};

export function ReferenceCatalogSection({
  selectedProduct,
  searchQuery,
  onResetFilters,
}: ReferenceCatalogSectionProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = catalogProducts.filter((product) => {
    const matchesDropdown =
      selectedProduct === "All products" || product.name === selectedProduct;
    const matchesQuery =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.code.toLowerCase().includes(normalizedQuery);
    return matchesDropdown && matchesQuery;
  });

  const isFiltered =
    selectedProduct !== "All products" || normalizedQuery.length > 0;

  return (
    <section
      id="catalog"
      className="w-full scroll-mt-24 py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        {/* Top Two-Column Header (#1724:8312) */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[564px_minmax(0,1fr)] lg:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              REFERENCE CATALOG
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Which APIs and SDKs are available?
            </h2>
          </div>

          <p className="max-w-[564px] font-[family-name:var(--font-poppins)] text-[17px] leading-[28.05px] text-[#51666A] lg:self-end">
            Only references that have been verified and published appear as
            available. Right now, none are published — so every product shows
            its honest status.
          </p>
        </div>

        {/* Dashed Status Banner (#1724:8324) */}
        <div className="mt-[44px] flex flex-wrap items-center justify-between gap-4 rounded-[18px] border-[1.6px] border-dashed border-[#CDE6E2] bg-white p-[22px]">
          <div className="flex items-center gap-4">
            <img
              src="/api-sdk-docs/icon-status-catalog.svg"
              alt=""
              width={34}
              height={34}
              className="h-[34px] w-[34px] shrink-0"
            />
            <div>
              <p className="font-[family-name:var(--font-plus-jakarta)] text-[18px] font-bold text-[#0B1F22]">
                API and SDK references are not currently available here.
              </p>
              <p className="mt-0.5 font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
                Explore{" "}
                <Link
                  href="/developer-integration"
                  className="font-semibold text-[#1E6E73] underline"
                >
                  Integrations
                </Link>{" "}
                or{" "}
                <Link
                  href="/global-support"
                  className="font-semibold text-[#1E6E73] underline"
                >
                  Help &amp; Support
                </Link>{" "}
                in the meantime.
              </p>
            </div>
          </div>

          {isFiltered && (
            <button
              type="button"
              onClick={onResetFilters}
              className="cursor-pointer rounded-full border border-[#D5E8E6] bg-[#EEFAF8] px-3.5 py-1.5 font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold text-[#1E6E73] hover:bg-[#ddf4f1]"
            >
              Show all 12 products
            </button>
          )}
        </div>

        {/* 12 Product Catalog Cards (#1724:8334) */}
        {filteredProducts.length > 0 ? (
          <div className="mt-[22px] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.name}
                className="flex min-h-[219.38px] flex-col gap-2 rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-[18px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-[40px] w-[40px] items-center justify-center rounded-[10px] bg-[#012226] font-[family-name:var(--font-poppins)] text-[13px] font-bold text-[#2FE0C8]">
                    {product.code}
                  </div>
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-[#EEF1F2] px-[10px] py-[5px]">
                    <span className="h-[6px] w-[6px] rounded-[3px] bg-[#51666A]" />
                    <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
                      NOT PUBLISHED
                    </span>
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[16.5px] font-bold leading-[18.48px] tracking-[-0.025em] text-[#0B1F22]">
                  {product.name}
                </h3>

                <dl className="grid grid-cols-[48.16px_1fr] gap-x-[10px] gap-y-1">
                  <dt className="font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold leading-[20.63px] text-[#0B1F22]">
                    API
                  </dt>
                  <dd className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    —
                  </dd>
                  <dt className="font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold leading-[20.63px] text-[#0B1F22]">
                    SDK
                  </dt>
                  <dd className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    —
                  </dd>
                  <dt className="font-[family-name:var(--font-poppins)] text-[12.5px] font-semibold leading-[20.63px] text-[#0B1F22]">
                    Version
                  </dt>
                  <dd className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    —
                  </dd>
                </dl>

                <div className="mt-auto pt-2 border-t-[0.8px] border-dashed border-[#D5E8E6]">
                  <p className="font-[family-name:var(--font-poppins)] text-[12.5px] leading-[20.63px] text-[#51666A]">
                    Reference will appear once verified.
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-[22px] rounded-[16px] border-[0.8px] border-[#D5E8E6] bg-white p-8 text-center">
            <p className="font-[family-name:var(--font-poppins)] text-[15px] text-[#51666A]">
              No matching product references found for “{searchQuery}”.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
