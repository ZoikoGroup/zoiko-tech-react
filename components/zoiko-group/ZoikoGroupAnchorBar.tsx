const ANCHOR_ITEMS = [
  { label: "Relationship", href: "#relationship" },
  { label: "Structure", href: "#structure" },
  { label: "Businesses", href: "#businesses" },
  { label: "Zoiko Tech’s role", href: "#role" },
  { label: "Trust", href: "#trust" },
  { label: "Contracting", href: "#contracting" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function ZoikoGroupAnchorBar() {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-0 z-30 w-full border-b-[0.8px] border-[#D5E8E6] bg-white/95 backdrop-blur-[8px]"
    >
      <div className="mx-auto flex h-[58px] max-w-[1536px] items-center gap-2 overflow-x-auto px-6 sm:px-10 lg:gap-7 lg:px-[80px]">
        {ANCHOR_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="shrink-0 bg-transparent px-1 py-2 font-[family-name:var(--font-poppins)] text-[13.5px] font-medium text-[#51666A] transition-colors hover:text-[#0B1F22]"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
