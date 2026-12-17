import Image from "next/image";

const REGISTRY_ROWS = [
  {
    code: "SAC",
    name: "Global Headquarters",
    location: "Sacramento, California, United States",
    status: "ACTIVE",
    coordinates: "38.58° N, 121.49° W",
  },
  {
    code: "LDN",
    name: "European Headquarters",
    location: "London, United Kingdom",
    status: "ACTIVE",
    coordinates: "51.52° N, 0.14° W",
  },
];

export default function LocationRegistrySection() {
  return (
    <section
      id="location-registry"
      className="w-full py-[50px] text-white"
      style={{
        background:
          "radial-gradient(circle 440px at 86% 12%, rgba(21, 135, 142, 1) 0%, rgba(6, 38, 40, 1) 100%)",
      }}
    >
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[24px] px-6 sm:px-[32px]">
        {/* Section header with C */}
        <div className="flex items-start gap-[18px] sm:gap-[24px]">
          <div className="w-[72px] shrink-0 sm:w-[120px]">
            <span
              aria-hidden="true"
              className="block font-plus-jakarta text-[72px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#2FE0C8] sm:text-[96px]"
            >
              C
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <span className="font-poppins text-[12px] font-semibold uppercase leading-none tracking-[0.24em] text-[#8FB0AD]">
              Approved locations
            </span>
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[44px]">
              The location registry
            </h2>
            <p className="max-w-[700px] pt-[5px] font-poppins text-[16px] font-normal leading-[1.65] text-[#8FB0AD] sm:text-[17px]">
              This list is the authoritative record. Locations appear only when
              approved and active.
            </p>
          </div>
        </div>

        {/* Authoritative registry table */}
        <div className="pt-[12px] overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#7FF0DD]/40 font-poppins text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7FF0DD]">
                <th className="w-[128.67px] px-[16px] py-[14px] font-semibold">
                  Code
                </th>
                <th className="w-[515.17px] px-[16px] py-[14px] font-semibold">
                  Location
                </th>
                <th className="w-[204.31px] px-[16px] py-[14px] font-semibold">
                  Status
                </th>
                <th className="w-[327.84px] px-[16px] py-[14px] font-semibold">
                  Coordinates
                </th>
              </tr>
            </thead>
            <tbody>
              {REGISTRY_ROWS.map((row) => (
                <tr
                  key={row.code}
                  className="border-b border-[#7FF0DD]/15 transition-colors hover:bg-white/[0.02]"
                >
                  <td className="px-[16px] py-[32px] font-inter text-[13.5px] font-semibold text-[#2FE0C8]">
                    {row.code}
                  </td>
                  <td className="px-[16px] py-[22.25px]">
                    <div className="font-plus-jakarta text-[17px] font-bold text-white">
                      {row.name}
                    </div>
                    <div className="mt-[1px] font-poppins text-[13.5px] font-normal leading-[22.28px] text-[#8FB0AD]">
                      {row.location}
                    </div>
                  </td>
                  <td className="px-[16px] py-[31.5px]">
                    <span className="inline-flex items-center gap-[6px] rounded-full bg-[#2FE0C8]/15 px-[10px] pt-[5px] pb-[6px] font-poppins text-[11px] font-semibold uppercase leading-none tracking-[0.12em] text-[#2FE0C8]">
                      <span className="h-[7px] w-[7px] rounded-full bg-[#2FE0C8]" />
                      {row.status}
                    </span>
                  </td>
                  <td className="px-[16px] py-[32px] font-inter text-[13px] font-medium text-[#A9C4C2]">
                    {row.coordinates}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-b border-dashed border-[#7FF0DD]/30 px-[20px] py-[19.5px] text-center font-poppins text-[14px] font-normal leading-[1.65] text-[#8FB0AD]">
            Additional operating hubs appear only when present in the current
            approved location registry.
          </div>
        </div>

        {/* Map + copy row */}
        <div className="grid grid-cols-1 items-center gap-[24px] lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div
            className="relative h-[220px] w-full overflow-hidden rounded-[6px] border border-[#7FF0DD]/20 shadow-[0px_30px_60px_0px_rgba(1,34,38,0.2)] sm:h-[308.33px]"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(10, 74, 76, 1) 0%, rgba(1, 34, 38, 1) 100%)",
            }}
          >
            <img
              src="/global-presence/registry-map-grid.svg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <Image
              src="/global-presence/registry-map-bg.webp"
              alt="Supplementary globe map showing Global HQ in Sacramento, California and European HQ in London, United Kingdom"
              fill
              sizes="(min-width: 1024px) 710px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-col gap-[6.75px]">
            <h3 className="font-plus-jakarta text-[19px] font-bold text-white">
              Same records, on a map
            </h3>
            <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#A9C4C2]">
              The map is supplementary and shows exactly the locations listed
              above. If it doesn’t load, the table has everything.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
