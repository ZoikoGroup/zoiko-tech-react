const DO_ITEMS = [
  "Use approved logo files only",
  "Keep clear space around the logo",
  "Use the name \u201cZoiko Tech\u201d as written",
];

const DONT_ITEMS = [
  "Stretch, recolor or redraw the logo",
  "Imply endorsement or partnership",
  "Combine the logo with other marks",
];

export default function BrandGuidelinesSection() {
  return (
    <section
      id="brand-guidelines"
      className="relative scroll-mt-40 overflow-hidden bg-[#001415] py-[64px]"
    >
      <img
        src="/press-and-media/brand-bg-texture.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      />

      <div className="relative z-10 mx-auto max-w-[1376px] px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-2 lg:gap-12">
          <div>
            <p
              className="font-poppins text-[14px] font-semibold uppercase tracking-[0.18em] text-[#A9C4C2] sm:text-[17px]"
              style={{ color: "#A9C4C2" }}
            >
              Brand guidelines
            </p>

            <h2 className="mt-1.5 font-plus-jakarta text-[34px] font-bold leading-[1.12em] tracking-[-0.025em] text-white sm:text-[42px] sm:leading-[47.04px]">
              Using the Zoiko Tech brand
            </h2>
          </div>

          <p
            className="font-poppins text-[16px] leading-[28.05px] text-[#A9C4C2] sm:text-[17px]"
            style={{ color: "#A9C4C2" }}
          >
            Clear permissions and prohibited alterations. For licensing
            questions, use the media request form.
          </p>
        </div>

        {/* Do / Don't 2-column grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#2FE0C8]/[0.22] bg-white/[0.04] p-[26px]">
            <div className="flex items-center gap-2.5">
              <img
                src="/press-and-media/icon-brand-do.svg"
                alt=""
                width={20}
                height={20}
              />
              <h3 className="font-plus-jakarta text-[19px] font-bold text-white">
                Please do
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {DO_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <img
                    src="/press-and-media/icon-check-mint.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                  />
                  <span
                    className="font-poppins text-[15px] leading-[24px] text-[#C4D9D7]"
                    style={{ color: "#C4D9D7" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#2FE0C8]/[0.22] bg-white/[0.04] p-[26px]">
            <div className="flex items-center gap-2.5">
              <img
                src="/press-and-media/icon-brand-dont.svg"
                alt=""
                width={20}
                height={20}
              />
              <h3 className="font-plus-jakarta text-[19px] font-bold text-white">
                Please don&rsquo;t
              </h3>
            </div>

            <ul className="mt-4 space-y-2.5">
              {DONT_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <img
                    src="/press-and-media/icon-cross-coral.svg"
                    alt=""
                    width={17}
                    height={17}
                    className="shrink-0"
                  />
                  <span
                    className="font-poppins text-[15px] leading-[24px] text-[#C4D9D7]"
                    style={{ color: "#C4D9D7" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3 Brand Logo Specimens */}
        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="relative flex h-[120px] items-center justify-center rounded-[16px] bg-white px-4">
            <img
              src="/press-and-media/logo-on-light.svg"
              alt="Zoiko Tech logo on light background"
              width={110}
              height={58}
            />
            <span className="absolute bottom-2.5 left-3.5 font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#51666A]">
              ON LIGHT
            </span>
          </div>

          <div className="relative flex h-[120px] items-center justify-center rounded-[16px] border border-[#7FF0DD]/30 bg-[#012226] px-4">
            <img
              src="/press-and-media/logo-on-dark.svg"
              alt="Zoiko Tech logo on dark background"
              width={110}
              height={58}
            />
            <span className="absolute bottom-2.5 left-3.5 font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#7FF0DD]">
              ON DARK
            </span>
          </div>

          <div className="relative flex h-[120px] items-center justify-center overflow-hidden rounded-[16px] border-[1.6px] border-[#F28B78] bg-white/[0.04] px-4">
            <img
              src="/press-and-media/logo-distorted.svg"
              alt="Example showing prohibited distortion and recoloring"
              width={196}
              height={58}
            />
            <span
              className="absolute bottom-2.5 left-3.5 font-poppins text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F28B78]"
              style={{ color: "#F28B78" }}
            >
              DON&rsquo;T DISTORT OR RECOLOR
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
