import Link from "next/link";

const HELP_ROUTES = [
  {
    href: "#browse-by-platform",
    icon: "/help-and-support/icon-route-platform.svg",
    arrow: "/help-and-support/icon-arrow-teal.svg",
    title: "Product & platform help",
    description: "Guides for the platform you use.",
    cta: "Browse platforms",
    dark: false,
  },
  {
    href: "/documentation",
    icon: "/help-and-support/icon-route-tech.svg",
    arrow: "/help-and-support/icon-arrow-teal.svg",
    title: "Technical & developer help",
    description: "Documentation, APIs and SDKs.",
    cta: "Open documentation",
    dark: false,
  },
  {
    href: "#browse-by-topic",
    icon: "/help-and-support/icon-route-billing.svg",
    arrow: "/help-and-support/icon-arrow-teal.svg",
    title: "Account & billing guidance",
    description: "Access, permissions and invoice questions.",
    cta: "Browse topics",
    dark: false,
  },
  {
    href: "/status-dashboard",
    icon: "/help-and-support/icon-route-status.svg",
    arrow: "/help-and-support/icon-arrow-teal.svg",
    title: "System Status",
    description: "Check whether a service is having issues.",
    cta: "View System Status",
    dark: false,
  },
  {
    href: "/trust-center",
    icon: "/help-and-support/icon-route-security.svg",
    arrow: "/help-and-support/icon-arrow-teal.svg",
    title: "Security & trust",
    description: "Report vulnerabilities and find trust information.",
    cta: "Go to Trust routes",
    dark: false,
  },
  {
    href: "/company-contact-us",
    icon: "/help-and-support/icon-route-contact.svg",
    arrow: "/help-and-support/icon-arrow-mint.svg",
    title: "Contact Support",
    description: "Still stuck? Send a support request.",
    cta: "Go to Contact Support",
    dark: true,
  },
];

export default function ChooseRouteSection() {
  return (
    <section className="bg-white py-[56px]">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-8">
        <p className="font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#1E6E73]">
          Where to start
        </p>

        <h2 className="mt-2 font-plus-jakarta text-[32px] font-bold leading-[1.15em] tracking-[-0.025em] text-[#012226] sm:text-[40px]">
          Choose a help route
        </h2>

        <p className="mt-2 max-w-[680px] font-poppins text-[16px] leading-[26px] text-[#51666A]">
          Pick the path that matches what you need. Self-service first &mdash;
          Contact Support when it doesn&rsquo;t solve it.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {HELP_ROUTES.map((route) => (
            <Link
              key={route.title}
              href={route.href}
              className={`group flex items-start gap-4 rounded-[22px] border p-6 shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] transition-all ${
                route.dark
                  ? "border-[#012226] bg-[#012226] hover:border-[#2FE0C8]/50"
                  : "border-[#D5E8E6] bg-white hover:border-[#1E6E73]/50"
              }`}
            >
              <div
                className={`flex h-[56px] w-[56px] shrink-0 items-center justify-center rounded-[16px] ${
                  route.dark ? "bg-[#2FE0C8]" : "bg-[#DDF4F2]"
                }`}
              >
                <img
                  src={route.icon}
                  alt=""
                  width={26}
                  height={26}
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3
                  className={`font-plus-jakarta text-[19px] font-bold leading-[1.25em] ${
                    route.dark ? "text-white" : "text-[#012226]"
                  }`}
                >
                  {route.title}
                </h3>

                <p
                  className={`mt-1.5 font-poppins text-[14px] leading-[22px] ${
                    route.dark ? "text-[#B8D3D0]" : "text-[#51666A]"
                  }`}
                >
                  {route.description}
                </p>

                <span
                  className={`mt-3 inline-flex items-center gap-1.5 font-poppins text-[14px] font-semibold ${
                    route.dark ? "text-[#2FE0C8]" : "text-[#1E6E73]"
                  }`}
                >
                  <span>{route.cta}</span>
                  <img
                    src={route.arrow}
                    alt=""
                    width={15}
                    height={20}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
