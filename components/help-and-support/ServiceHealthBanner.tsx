import Link from "next/link";

export default function ServiceHealthBanner() {
  return (
    <section className="bg-[#012226] py-6">
      <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-5 px-6 sm:px-8 lg:flex-row lg:items-center">
        <div className="flex items-start gap-5 sm:items-center">
          <div className="relative flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#2FE0C8]/[0.14]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-[6px] rounded-full border border-[#2FE0C8]/40"
            />
            <img
              src="/help-and-support/icon-health-status.svg"
              alt=""
              width={26}
              height={26}
            />
          </div>

          <div>
            <h2 className="font-plus-jakarta text-[20px] font-bold leading-[1.25em] text-white">
              Something not working?
            </h2>
            <p className="mt-1 font-poppins text-[14.5px] leading-[22px] text-[#B8D3D0]">
              Check System Status first. Live service health is only shown there
              &mdash; we don&rsquo;t copy incident details onto this page.
            </p>
          </div>
        </div>

        <Link
          href="/status-dashboard"
          className="inline-flex h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-[10px] bg-[#2FE0C8] px-6 font-poppins text-[15px] font-semibold text-[#001415] transition-colors hover:bg-[#52ead5]"
        >
          <span>View System Status</span>
          <img
            src="/help-and-support/icon-arrow-dark.svg"
            alt=""
            width={17}
            height={17}
          />
        </Link>
      </div>
    </section>
  );
}
