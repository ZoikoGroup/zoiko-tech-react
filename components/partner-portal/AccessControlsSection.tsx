import Link from "next/link";

const CONTROLS = [
  {
    step: "1",
    icon: "/partner-portal/icon-control-1.svg",
    title: "Organization approved",
    description: "Your company has an approved partnership.",
  },
  {
    step: "2",
    icon: "/partner-portal/icon-control-2.svg",
    title: "Invitation",
    description: "An admin invites you to the portal.",
  },
  {
    step: "3",
    icon: "/partner-portal/icon-control-3.svg",
    title: "Identity verified",
    description: "You sign in with strong authentication.",
  },
  {
    step: "4",
    icon: "/partner-portal/icon-control-4.svg",
    title: "Role assigned",
    description: "Your role sets what you can do.",
  },
  {
    step: "5",
    icon: "/partner-portal/icon-control-5.svg",
    title: "Entitlements",
    description: "Your organization’s entitlements set what you can see.",
  },
];

export default function AccessControlsSection() {
  return (
    <section className="bg-white py-[50px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          How access works
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          Five separate controls
        </h2>

        <p className="mt-2 max-w-[680px] font-poppins text-[16px] leading-[26px] text-[#51666A]">
          Each one is checked on its own. Having one never grants another.
        </p>

        <div className="relative mt-10">
          {/* Desktop dashed connector behind step icon cards */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-[36px] hidden h-[2px] border-t-2 border-dashed border-[#1E6E73]/50 lg:block"
          />

          <ol className="relative grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-5">
            {CONTROLS.map((item) => (
              <li key={item.step} className="flex flex-col items-center">
                <div className="relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-[22px] border border-[#D5E8E6] bg-white shadow-[0_14px_30px_0_rgba(1,34,38,0.08)]">
                  <img
                    src={item.icon}
                    alt=""
                    width={30}
                    height={30}
                  />
                  <span className="absolute -right-[7px] -top-[7px] flex h-[26px] w-[26px] items-center justify-center rounded-[13px] bg-[#012226] font-poppins text-[12px] font-bold text-[#2FE0C8]">
                    {item.step}
                  </span>
                </div>

                <h3 className="mt-4 text-center font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-center font-poppins text-[13.5px] leading-[21px] text-[#51666A]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-10 flex items-center gap-3 rounded-[16px] border border-[#D5E8E6] bg-[#EEFAF8] px-5 py-4">
          <img
            src="/partner-portal/icon-info-controls.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />
          <p className="font-poppins text-[14.5px] leading-[22px] text-[#0B1F22]">
            Creating an account doesn&rsquo;t create or approve a partnership.
            Prospective partners start on{" "}
            <Link
              href="/supplier"
              className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
            >
              Partners
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
