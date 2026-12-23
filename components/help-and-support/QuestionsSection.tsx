import Link from "next/link";

export default function QuestionsSection() {
  return (
    <section className="bg-[#EEFAF8] py-[56px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          Quick answers
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          Common questions
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              Where should I start?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
              Search help or choose a route above. Self-service guides and
              documentation are the fastest way to an answer.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              How do I know if a service is down?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
              Check System Status. It&rsquo;s the only place live service health
              is shown.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              How do I contact support?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
              Use{" "}
              <Link
                href="/company-contact-us"
                className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
              >
                Contact Support
              </Link>{" "}
              if self-service doesn&rsquo;t solve your problem.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              Where do I sign in to my account?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
              Sign in from the product you use. For sign-in problems, see the
              Account &amp; access topic or contact support.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              How do I report a security vulnerability?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
              Use Responsible Disclosure &mdash; please don&rsquo;t send
              vulnerability details through routine support.
            </p>
          </article>

          <article className="rounded-[18px] border border-[#D5E8E6] bg-white p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]">
            <h3 className="font-plus-jakarta text-[17px] font-bold leading-[1.3em] text-[#012226]">
              I&rsquo;m a partner. Where do I go?
            </h3>
            <p className="mt-2 font-poppins text-[14.5px] leading-[23px] text-[#51666A]">
              Approved partners use the{" "}
              <Link
                href="/partner-portal"
                className="font-semibold text-[#1E6E73] underline-offset-2 hover:underline"
              >
                Partner Portal
              </Link>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
