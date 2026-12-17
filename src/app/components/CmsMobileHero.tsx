const variants = [
  { brand: "Outback", canvas: "bg-[#fff9f5]", tint: "bg-[#efded4]", ink: "bg-[#8f322a]" },
  { brand: "Carrabba’s", canvas: "bg-[#fffdf5]", tint: "bg-[#ebe3cc]", ink: "bg-[#76553f]" },
  { brand: "Bonefish", canvas: "bg-[#f5faf9]", tint: "bg-[#d5e4e3]", ink: "bg-[#36585e]" },
];

type CmsMobileHeroProps = {
  title: string;
  summary: string;
  comparison: string;
  placeholder: string;
};

export function CmsMobileHero({ title, summary, comparison, placeholder }: CmsMobileHeroProps) {
  return (
    <header className="mb-10 md:hidden">
      <h1 className="mb-3 text-3xl leading-tight tracking-tight sm:text-4xl">{title}</h1>
      <p className="mb-6 text-base leading-relaxed text-[#666] sm:text-lg">{summary}</p>

      <figure className="max-w-lg border border-[#e5e5e0] bg-[#efefeb] px-3 py-4 sm:px-5">
        <figcaption className="mb-4">
          <span className="block text-sm font-medium">{comparison}</span>
          <span className="mt-0.5 block text-xs text-[#666]">{placeholder}</span>
        </figcaption>
        <ul className="grid grid-cols-3 gap-2 sm:gap-3">
          {variants.map(({ brand, canvas, tint, ink }) => (
            <li key={brand} className="min-w-0">
              {/* Equal proportions let the reader compare the same slots across themes. */}
              <div aria-hidden="true" className={`overflow-hidden rounded-sm border border-black/10 ${canvas}`}>
                <div className={`h-2.5 ${ink}`} />
                <div className="p-2">
                  <div className={`grid aspect-[5/4] place-items-center rounded-[2px] ${tint}`}>
                    <svg viewBox="0 0 24 24" className="size-5 text-black/35" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="16" rx="2" />
                      <circle cx="9" cy="9" r="1.25" />
                      <path d="m4 17 4-4 3 3 4-5 5 6" />
                    </svg>
                  </div>
                  <div className={`mb-1.5 mt-2.5 h-1.5 w-3/4 rounded-full ${ink}`} />
                  <div className="mb-1 h-1 w-full rounded-full bg-black/15" />
                  <div className="h-1 w-2/3 rounded-full bg-black/15" />
                  <div className={`mt-2.5 h-2.5 w-1/2 rounded-[2px] ${ink}`} />
                </div>
              </div>
              <p className="mt-2 text-center text-[11px] font-medium sm:text-xs">{brand}</p>
            </li>
          ))}
        </ul>
      </figure>
    </header>
  );
}
