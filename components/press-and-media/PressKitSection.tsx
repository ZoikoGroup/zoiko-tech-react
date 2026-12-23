const PRESS_KIT_ITEMS = [
  {
    image: "/press-and-media/kit-logos.webp",
    icon: "/press-and-media/icon-kit-logos.svg",
    title: "Logos",
    description: "Primary and alternate logo files.",
  },
  {
    image: "/press-and-media/kit-photography.webp",
    icon: "/press-and-media/icon-kit-photography.svg",
    title: "Photography",
    description: "Approved office and product imagery.",
  },
  {
    image: "/press-and-media/kit-profiles.webp",
    icon: "/press-and-media/icon-kit-profiles.svg",
    title: "Executive profiles",
    description: "Approved public biographies.",
  },
  {
    image: "/press-and-media/kit-factsheet.webp",
    icon: "/press-and-media/icon-kit-factsheet.svg",
    title: "Fact sheet",
    description: "One-page company overview.",
  },
];

export default function PressKitSection() {
  return (
    <section id="press-kit" className="scroll-mt-40 bg-white py-[50px]">
      <div className="mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#51666A] sm:text-[17px]">
              Press kit
            </p>

            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-[#0B1F22] sm:text-[42px] sm:leading-[47.04px]">
              Assets for media use
            </h2>
          </div>

          <p className="font-poppins text-[16px] leading-[28.05px] text-[#51666A] sm:text-[17px]">
            Each asset will show its version, owner, rights, dimensions and an
            accessibility description. None are published yet.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PRESS_KIT_ITEMS.map((item) => (
            <article
              key={item.title}
              className="flex flex-col overflow-hidden rounded-[22px] border border-[#D5E8E6] bg-white"
            >
              <div
                className="relative h-[160px] w-full overflow-hidden"
                style={{
                  background:
                    "linear-gradient(150deg, rgba(1, 34, 38, 1) 0%, rgba(13, 95, 97, 1) 100%)",
                }}
              >
                <img
                  src={item.image}
                  alt=""
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-[14px] bottom-[12px] flex h-[42px] w-[42px] items-center justify-center rounded-[12px] bg-white shadow-sm">
                  <img
                    src={item.icon}
                    alt=""
                    width={20}
                    height={20}
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-plus-jakarta text-[18px] font-bold leading-[1.3em] text-[#0B1F22]">
                  {item.title}
                </h3>

                <p className="mt-1 font-poppins text-[13px] leading-[20px] text-[#51666A]">
                  {item.description}
                </p>

                <dl className="mt-4 space-y-1.5 font-poppins text-[12.5px]">
                  <div className="flex items-center justify-between border-b border-dashed border-[#D5E8E6] pb-1">
                    <dt className="font-semibold text-[#0B1F22]">Version</dt>
                    <dd className="text-[#51666A]">&mdash;</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-dashed border-[#D5E8E6] pb-1">
                    <dt className="font-semibold text-[#0B1F22]">Rights</dt>
                    <dd className="text-[#51666A]">Pending approval</dd>
                  </div>
                  <div className="flex items-center justify-between pb-1">
                    <dt className="font-semibold text-[#0B1F22]">Format</dt>
                    <dd className="text-[#51666A]">&mdash;</dd>
                  </div>
                </dl>

                <div className="mt-4 flex items-center justify-center gap-2 rounded-[10px] border border-dashed border-[#C9DEDB] bg-[#F9FCFB] px-3 py-2.5 font-poppins text-[13px] font-semibold text-[#51666A]">
                  <img
                    src="/press-and-media/icon-kit-locked.svg"
                    alt=""
                    width={16}
                    height={16}
                  />
                  <span>Not yet available</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
