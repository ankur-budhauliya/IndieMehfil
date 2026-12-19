import { siteConfig } from "@/config/site";

export function MarqueeTicker() {
  const items = [...siteConfig.marqueeItems, ...siteConfig.marqueeItems];

  return (
    <div
      className="relative overflow-hidden border-y border-white/10 bg-[#ED1C24] py-3 text-white select-none"
      aria-label="Live listening room cities"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.22em]">
              {item}
            </span>
            <span
              className="inline-block h-1.5 w-1.5 rotate-45 bg-white/80"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
