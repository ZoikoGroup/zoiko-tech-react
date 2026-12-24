import Image from "next/image";

const CAPABILITY_CLUSTERS = [
  {
    title: "SaaS platforms",
    description: "Configurable software platforms that reduce custom build effort.",
    exampleUseCase: "Replacing a fragmented set of tools with one platform",
    constraints: "Fit depends on configuration limits and data needs",
    image: "/technology-saas-solutions/cap-saas-platforms.webp",
    icon: "/technology-saas-solutions/icon-cap-saas.svg",
    spanClass: "md:col-span-2",
  },
  {
    title: "Integration & modernization",
    description: "Connect legacy and modern systems through documented interfaces.",
    exampleUseCase: "Exposing an older system to new applications",
    constraints: "Requires published interfaces and access rights",
    image: "/technology-saas-solutions/cap-integration.webp",
    icon: "/technology-saas-solutions/icon-cap-integration.svg",
    spanClass: "md:col-span-2",
  },
  {
    title: "Developer enablement",
    description: "Tools and references that help engineering teams build faster.",
    exampleUseCase: "Giving teams consistent APIs and documentation",
    constraints: "Depends on published API & SDK references",
    image: "/technology-saas-solutions/cap-developer.webp",
    icon: "/technology-saas-solutions/icon-cap-developer.svg",
    spanClass: "md:col-span-2",
  },
  {
    title: "Cloud-aligned operations",
    description: "Operating models designed around scalable cloud delivery.",
    exampleUseCase: "Moving workloads toward managed cloud operations",
    constraints: "Regions and service levels are not stated here",
    image: "/technology-saas-solutions/cap-cloud-ops.webp",
    icon: "/technology-saas-solutions/icon-cap-cloud.svg",
    spanClass: "md:col-span-3",
  },
  {
    title: "Intelligent automation",
    description: "Automating repetitive steps, with human oversight where it matters.",
    exampleUseCase: "Automating routine approvals with review checkpoints",
    constraints: "AI outputs require review; see Responsible AI",
    image: "/technology-saas-solutions/cap-automation.webp",
    icon: "/technology-saas-solutions/icon-cap-automation.svg",
    spanClass: "md:col-span-3",
  },
];

export default function TechSaasCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="w-full py-[50px]"
      style={{
        background:
          "linear-gradient(180deg, rgba(244, 252, 251, 1) 0%, rgba(233, 248, 245, 1) 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1536px] px-6 sm:px-8 xl:px-[80px]">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2 xl:gap-[48px]">
          <div>
            <p className="font-[family-name:var(--font-poppins)] text-[17px] font-semibold uppercase tracking-[0.18em] text-[#51666A]">
              Capability overview
            </p>
            <h2 className="mt-[12px] font-[family-name:var(--font-plus-jakarta)] text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] xl:text-[42px] xl:leading-[47.04px]">
              Five capability clusters
            </h2>
          </div>

          <p className="font-[family-name:var(--font-poppins)] text-[17px] font-normal leading-[28.05px] text-[#51666A]">
            Proposed editorial groupings, subject to approval against Zoiko Tech’s
            solution taxonomy. No product names, SKUs or availability are implied.
          </p>
        </div>

        <div className="mt-[44px] grid grid-cols-1 gap-[18px] md:grid-cols-6">
          {CAPABILITY_CLUSTERS.map((cluster) => (
            <article
              key={cluster.title}
              className={`flex flex-col overflow-hidden rounded-[24px] border-[0.8px] border-[#D5E8E6] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.1)] ${cluster.spanClass}`}
            >
              <div className="relative h-[170px] w-full shrink-0 bg-[#012226]">
                <Image
                  src={cluster.image}
                  alt={cluster.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(1, 34, 38, 0) 40%, rgba(1, 34, 38, 0.6) 100%)",
                  }}
                />

                <div className="absolute right-[14px] top-[14px] inline-flex items-center gap-[6px] rounded-full bg-[#FFF3DA] px-[10px] py-[5px]">
                  <span className="h-[6px] w-[6px] rounded-[3px] bg-[#8A5E00]" />
                  <span className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase leading-none tracking-[0.12em] text-[#8A5E00]">
                    Proposed
                  </span>
                </div>

                <div className="absolute left-[18px] top-[104px] flex h-[50px] w-[50px] items-center justify-center rounded-[14px] bg-white shadow-[0_10px_20px_0_rgba(0,0,0,0.2)]">
                  <Image
                    src={cluster.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="h-[20px] w-[20px]"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-[10px] p-[22px]">
                <h3 className="font-[family-name:var(--font-plus-jakarta)] text-[21px] font-bold leading-[23.52px] tracking-[-0.025em] text-[#0B1F22]">
                  {cluster.title}
                </h3>

                <p className="font-[family-name:var(--font-poppins)] text-[14.5px] font-normal leading-[23.92px] text-[#51666A]">
                  {cluster.description}
                </p>

                <dl className="mt-auto grid gap-[10px] border-t-[0.8px] border-[#D5E8E6] pt-[12px]">
                  <div>
                    <dt className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                      Example use case
                    </dt>
                    <dd className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                      {cluster.exampleUseCase}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                      Constraints
                    </dt>
                    <dd className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                      {cluster.constraints}
                    </dd>
                  </div>

                  <div>
                    <dt className="font-[family-name:var(--font-poppins)] text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#17585C]">
                      Proof
                    </dt>
                    <dd className="font-[family-name:var(--font-poppins)] text-[13.5px] font-normal leading-[22.27px] text-[#0B1F22]">
                      Evidence pending
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
