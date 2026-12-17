import { useLayoutEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import outback from "../../imports/case-studies/cms-brand-cards/outback.jpg";
import carrabbas from "../../imports/case-studies/cms-brand-cards/carrabbas.jpg";
import bonefish from "../../imports/case-studies/cms-brand-cards/bonefish.jpg";

const transparentImage = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const variants = [
  { brand: "Outback", src: outback, width: 580, height: 893 },
  { brand: "Carrabba’s", src: carrabbas, width: 417, height: 888 },
  { brand: "Bonefish", src: bonefish, width: 419, height: 635 },
];

type CmsMobileHeroProps = {
  title: string;
  summary: string;
  comparison: string;
  zoomHint: string;
  closePreview: string;
};

export function CmsMobileHero({
  title, summary, comparison, zoomHint, closePreview,
}: CmsMobileHeroProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<(typeof variants)[number] | null>(null);

  useLayoutEffect(() => {
    if (!selected || !dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    closeButton.current?.focus();
  }, [selected]);

  function closeCard() {
    dialog.current?.close();
    setSelected(null);
  }

  return (
    <header className="mb-10 md:hidden">
      <h1 className="mb-3 text-3xl leading-tight tracking-tight sm:text-4xl">{title}</h1>
      <p className="mb-6 text-base leading-relaxed text-[#666] sm:text-lg">{summary}</p>

      <figure className="max-w-lg border border-[#e5e5e0] bg-[#efefeb] px-3 py-4 sm:px-5">
        <figcaption className="mb-3">
          <span className="block text-sm font-medium">{comparison}</span>
          <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#666]">
            <Maximize2 size={12} aria-hidden="true" />
            {zoomHint}
          </span>
        </figcaption>
        <ul className="grid grid-cols-3 items-start gap-2 sm:gap-3">
          {variants.map((variant) => (
            <li key={variant.brand} className="min-w-0">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelected(variant)}
                className="block w-full rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a2a2a]"
              >
                <span className="mb-1.5 block text-[11px] font-medium sm:text-xs">
                  {variant.brand}
                </span>
                <picture>
                  <source media="(width < 48rem)" srcSet={variant.src} />
                  <img
                    src={transparentImage}
                    width={variant.width}
                    height={variant.height}
                    alt=""
                    className="h-auto w-full rounded-sm border border-black/10"
                  />
                </picture>
              </button>
            </li>
          ))}
        </ul>
      </figure>

      <dialog
        ref={dialog}
        aria-label={selected?.brand ?? comparison}
        onCancel={(event) => {
          event.preventDefault();
          closeCard();
        }}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[24rem] overflow-y-auto rounded-sm bg-[#f7f7f5] p-0 text-[#2a2a2a] backdrop:bg-black/75"
      >
        {selected && (
          <>
            <div className="sticky top-0 flex items-center justify-between border-b border-[#e5e5e0] bg-[#f7f7f5] px-3 py-1">
              <p className="text-sm font-medium">{selected.brand}</p>
              <button ref={closeButton} type="button" aria-label={closePreview} onClick={closeCard} className="grid size-11 place-items-center rounded-sm focus-visible:outline-2">
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <img className="h-auto w-full" src={selected.src} alt={selected.brand} width={selected.width} height={selected.height} />
          </>
        )}
      </dialog>
    </header>
  );
}
