import Image from "next/image";
import Link from "next/link";

export function ServiceHealthSection() {
  return (
    <section
      className="w-full py-[56px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[22px] border-[0.8px] border-[#D5E8E6] bg-white px-6 py-6 shadow-[0_16px_40px_0_rgba(1,34,38,0.06)] sm:px-7 lg:grid-cols-[60px_minmax(0,1fr)_auto]">
          <div className="relative grid h-[60px] w-[60px] place-items-center rounded-full bg-[#DDF4F2]">
            <span
              className="pointer-events-none absolute -inset-[14px] rounded-full border-[2px] border-[#A8DDD6]/[0.08]"
              aria-hidden="true"
            />
            <Image
              src="/help-support/hs-health-icon-20.svg"
              alt=""
              width={20}
              height={20}
              aria-hidden="true"
            />
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="font-[family-name:var(--font-plus-jakarta)] text-[19px] font-bold text-[#0B1F22]">
              Checking for a service issue?
            </h2>
            <p className="font-[family-name:var(--font-poppins)] text-[14.5px] leading-[23.92px] text-[#51666A]">
              System Status is the source of truth for service health and
              incidents. We link there rather than repeating incident details on
              this page.
            </p>
          </div>

          <div>
            <Link
              href="/status"
              className="inline-flex h-[50px] items-center justify-center gap-[10px] rounded-[10px] bg-[#1E6E73] px-6 font-[family-name:var(--font-poppins)] text-[15px] font-semibold text-white transition hover:bg-[#17585C]"
            >
              <span>View System Status</span>
              <Image
                src="/help-support/hs-arrow-right-17.svg"
                alt=""
                width={17}
                height={17}
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
