import Image from "next/image";
import Link from "next/link";

const ROLE_ITEMS = [
  {
    label: "Its products and platforms",
    icon: "/zoiko-group/icon-check-teal-1.svg",
  },
  {
    label: "Its contracts and commercial terms",
    icon: "/zoiko-group/icon-check-teal-2.svg",
  },
  {
    label: "Its policies — privacy, security and legal",
    icon: "/zoiko-group/icon-check-teal-3.svg",
  },
  {
    label: "Support for its customers",
    icon: "/zoiko-group/icon-check-teal-4.svg",
  },
  {
    label: "Hiring as the named employer",
    icon: "/zoiko-group/icon-check-teal-5.svg",
  },
];

export function ZoikoGroupRoleSection() {
  return (
    <section
      id="role"
      className="w-full py-20 lg:py-[96px]"
      style={{
        background: "linear-gradient(180deg, #F4FCFB 0%, #E9F8F5 100%)",
      }}
    >
      <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[80px]">
        <div className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-[#012226] lg:grid-cols-[756.8fr_619.2fr]">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-[44px]">
            <p className="font-[family-name:var(--font-poppins)] text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#2FE0C8]">
              Zoiko Tech within the group
            </p>
            <h2 className="mt-2.5 font-[family-name:var(--font-plus-jakarta)] text-[28px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px] sm:leading-[38.08px]">
              What Zoiko Tech is responsible for
            </h2>
            <p className="mt-3.5 max-w-[669px] font-[family-name:var(--font-poppins)] text-[16px] font-normal leading-[26.4px] text-[#C4D9D7]">
              Zoiko Tech owns its proposition end to end. Group membership
              doesn’t create group-wide guarantees.
            </p>

            {/* Checklist */}
            <ul className="mt-6 space-y-3">
              {ROLE_ITEMS.map((item) => (
                <li key={item.label} className="flex items-center gap-3">
                  <Image
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0"
                  />
                  <span className="font-[family-name:var(--font-poppins)] text-[15px] font-normal leading-[24.75px] text-[#C4D9D7]">
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>

            {/* Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/solutions"
                className="inline-flex h-[50px] items-center gap-2.5 rounded-[10px] bg-[#2FE0C8] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-[#001415] transition hover:brightness-105"
              >
                <span>Explore solutions</span>
                <Image
                  src="/zoiko-group/icon-arrow-right-dark.svg"
                  alt=""
                  width={17}
                  height={17}
                  className="h-[17px] w-[17px]"
                />
              </Link>
              <Link
                href="/global-presence"
                className="inline-flex h-[50px] items-center rounded-[10px] border-[0.8px] border-white/80 px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:border-white hover:bg-white/10"
              >
                Global presence
              </Link>
            </div>
          </div>

          {/* Right Photo Column */}
          <div className="relative min-h-[300px] w-full overflow-hidden lg:min-h-[479.43px]">
            <Image
              src="/zoiko-group/role-team.webp"
              alt="Zoiko Tech team at work"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
