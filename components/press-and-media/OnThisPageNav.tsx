const NAV_ITEMS = [
  { href: "#company-facts", label: "Company facts" },
  { href: "#press-kit", label: "Press kit" },
  { href: "#spokespeople", label: "Spokespeople" },
  { href: "#brand-guidelines", label: "Brand" },
  { href: "#interview-request", label: "Interview" },
  { href: "#faq", label: "FAQ" },
];

export default function OnThisPageNav() {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-24 z-20 border-b border-[#D5E8E6] bg-white/95 backdrop-blur-[8px]"
    >
      <div className="mx-auto flex max-w-[1376px] items-center gap-2 overflow-x-auto px-6 py-2.5 sm:px-10 lg:px-12">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-lg px-3.5 py-2 font-poppins text-[14px] font-medium leading-[23.1px] text-[#51666A] transition-colors hover:bg-[#EEFAF8] hover:text-[#012226]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
