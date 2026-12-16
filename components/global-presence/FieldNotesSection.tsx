import Link from "next/link";

const NOTES = [
  {
    tag: "NOTE 01 · SAC",
    question: "Where is Zoiko Tech headquartered?",
    answer:
      "Zoiko Tech Inc. — 1401 21st Street, Suite R, Sacramento, CA 95851, United States.",
    tiltClass: "md:rotate-0",
    pbClass: "pb-[48.76px]",
  },
  {
    tag: "NOTE 02 · LDN",
    question: "Where is the European Headquarters?",
    answer:
      "167–169 Great Portland Street, 5th Floor, London W1W 5PF, United Kingdom.",
    tiltClass: "md:rotate-[0.45deg] hover:rotate-0",
    pbClass: "pb-[48.76px]",
  },
  {
    tag: "NOTE 03 · ALL",
    question: "What do location records mean?",
    answer:
      "They confirm a verified physical presence — not product availability, legal entity coverage or local support.",
    tiltClass: "md:-rotate-[0.5deg] hover:rotate-0",
    pbClass: "pb-[24px]",
  },
];

const SEE_ALSO_LINKS = [
  { label: "About Zoiko Tech", href: "/about-zoiko-tech", external: false },
  {
    label: "Leadership & Governance",
    href: "/leadership-and-governance",
    external: false,
  },
  {
    label: "Technology Strategy",
    href: "/technology-strategy",
    external: false,
  },
  { label: "Zoiko Group ↗", href: "https://zoikogroup.com", external: true },
];

export default function FieldNotesSection() {
  return (
    <section className="w-full bg-white py-[50px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[48px] px-6 sm:px-[32px]">
        {/* Section header with ? */}
        <div className="flex items-start gap-[18px] sm:gap-[24px]">
          <div className="w-[72px] shrink-0 sm:w-[120px]">
            <span
              aria-hidden="true"
              className="block font-plus-jakarta text-[72px] font-extrabold leading-[0.85] tracking-[-0.05em] text-[#1E6E73] sm:text-[96px]"
            >
              ?
            </span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[7px]">
            <span className="font-poppins text-[12px] font-semibold uppercase leading-none tracking-[0.24em] text-[#51666A]">
              Field notes
            </span>
            <h2 className="font-plus-jakarta text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22] sm:text-[44px]">
              Quick answers
            </h2>
          </div>
        </div>

        {/* 3 Pinned Note Cards */}
        <div className="grid grid-cols-1 items-start gap-[22px] md:grid-cols-3">
          {NOTES.map((note) => (
            <article
              key={note.tag}
              className={`relative flex flex-col gap-[7px] rounded-[2px] border border-[#EFE6CF] bg-[#FFFDF6] px-[24px] pt-[39px] ${note.pbClass} shadow-[0px_12px_24px_0px_rgba(1,34,38,0.06)] transition-transform duration-300 ${note.tiltClass}`}
            >
              {/* Top-center teal pin */}
              <span
                aria-hidden="true"
                className="absolute -top-[9px] left-1/2 h-[22px] w-[22px] -translate-x-1/2 rounded-[11px] bg-[#1E6E73] shadow-[inset_0px_-3px_0px_0px_rgba(0,0,0,0.2)]"
              />

              <span className="block font-inter text-[11px] font-semibold text-[#8A7A50]">
                {note.tag}
              </span>
              <h3 className="pt-[4.4px] font-plus-jakarta text-[18px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0B1F22]">
                {note.question}
              </h3>
              <p className="font-poppins text-[15px] font-normal leading-[1.65] text-[#4E4A3E]">
                {note.answer}
              </p>
            </article>
          ))}
        </div>

        {/* See also bar */}
        <div className="flex flex-wrap items-center gap-x-[28px] gap-y-[6px] border-t-2 border-b border-t-[#012226] border-b-[#D5E8E6] py-[22px]">
          <span className="pb-[1px] font-poppins text-[12px] font-semibold uppercase tracking-[0.2em] text-[#51666A]">
            See also
          </span>

          {SEE_ALSO_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-plus-jakarta text-[17px] font-bold text-[#012226] transition-colors hover:text-[#1E6E73]"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="font-plus-jakarta text-[17px] font-bold text-[#012226] transition-colors hover:text-[#1E6E73]"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </div>
    </section>
  );
}
