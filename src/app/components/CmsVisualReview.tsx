import { useLayoutEffect, useRef, useState } from "react";
import { Maximize2, X } from "lucide-react";
import type { Locale } from "../../i18n";
import "./cms-editorial-cover.css";
import "./cms-visual-review.css";

const content = {
  "pt-br": {
    coverLine: "Um componente, três identidades.",
    coverCaption: "Dine Rewards nas três marcas",
    coverDetail: "Foto, título, benefícios e botão de inscrição seguem a mesma ordem. Cada marca traz sua própria oferta e identidade visual.",
    zoomHint: "Selecione uma imagem para ampliar",
    zoom: "Ampliar",
    close: "Fechar",
    system: "Design system · Figma",
    modeTitle: "Como o sistema muda de marca",
    modeDetail: "No Figma, o time de design trocava o modo de marca sem duplicar o componente. As variáveis mantinham o mesmo papel, mas usavam as cores e fontes de cada marca.",
    tokenCaption: "Exemplo · Cor primária e tipografia",
    fontRow: "Fonte do título",
    matrixCaption: "Exemplos da coleção Brand modes, no Figma.",
    selectorCaption: "Seletor de marca no Figma",
    selectorAlt: "Seletor do Figma com Outback marcado e Carrabba’s e Bonefish disponíveis.",
    editTitle: "O que era editável no CMS",
    editDetail: "O marketing podia adaptar o conteúdo e escolher a ênfase do botão sem redesenhar o componente.",
    published: "Outback · versão publicada",
    exampleAlt: "Módulo de inscrição do Dine Rewards do Outback",
    fields: [
      ["Imagem e identidade", "Foto do produto e logo Dine Rewards."],
      ["Mensagem", "Título do card, ícones e texto de cada benefício."],
      ["Ação", "Texto da chamada e estilo do botão: primário, secundário ou terciário."],
    ],
  },
  en: {
    coverLine: "One component, three brand identities.",
    coverCaption: "Dine Rewards across three brands",
    coverDetail: "The photo, headline, benefits, and sign-up button follow the same order. Each brand brings its own offer and visual identity.",
    zoomHint: "Select an image to enlarge it",
    zoom: "Enlarge",
    close: "Close",
    system: "Design system · Figma",
    modeTitle: "How the system switches between brands",
    modeDetail: "In Figma, the design team could switch brand modes without duplicating the component. Each variable kept the same role while drawing on the brand’s own colors and fonts.",
    tokenCaption: "Example · Primary color and typography",
    fontRow: "Headline font",
    matrixCaption: "Examples from the Brand modes collection in Figma.",
    selectorCaption: "Brand mode selector in Figma",
    selectorAlt: "Figma’s mode selector with Outback selected and Carrabba’s and Bonefish available.",
    editTitle: "What marketing could edit in the CMS",
    editDetail: "The marketing team could adapt the content and choose how much emphasis to give the button without redesigning the component.",
    published: "Outback · published version",
    exampleAlt: "Outback’s Dine Rewards sign-up module",
    fields: [
      ["Image and identity", "Product photo and Dine Rewards logo."],
      ["Message", "Card headline, plus an icon and copy for each benefit."],
      ["Action", "Call-to-action copy and button style: primary, secondary, or tertiary."],
    ],
  },
  es: {
    coverLine: "Un componente, tres identidades de marca.",
    coverCaption: "Dine Rewards en las tres marcas",
    coverDetail: "La foto, el título, los beneficios y el botón de registro siguen el mismo orden. Cada marca tiene su propia oferta e identidad visual.",
    zoomHint: "Selecciona una imagen para ampliarla",
    zoom: "Ampliar",
    close: "Cerrar",
    system: "Sistema de diseño · Figma",
    modeTitle: "Cómo se adapta el sistema a cada marca",
    modeDetail: "En Figma, el equipo de diseño podía cambiar de modo de marca sin duplicar el componente. Las variables cumplían la misma función, pero usaban los colores y las fuentes de cada marca.",
    tokenCaption: "Ejemplo · Color primario y tipografía",
    fontRow: "Fuente del título",
    matrixCaption: "Ejemplos de la colección Brand modes en Figma.",
    selectorCaption: "Selector de marca en Figma",
    selectorAlt: "Selector de Figma con Outback seleccionado y Carrabba’s y Bonefish disponibles.",
    editTitle: "Qué se podía editar en el CMS",
    editDetail: "El equipo de marketing podía adaptar el contenido y elegir el énfasis del botón sin rediseñar el componente.",
    published: "Outback · versión publicada",
    exampleAlt: "Módulo de registro de Dine Rewards de Outback",
    fields: [
      ["Imagen e identidad", "Foto del producto y logotipo de Dine Rewards."],
      ["Mensaje", "Título de la tarjeta, icono y texto de cada beneficio."],
      ["Acción", "Texto de la llamada a la acción y estilo del botón: primario, secundario o terciario."],
    ],
  },
} satisfies Record<Locale, Record<string, string | string[][]>>;

const assets = `${import.meta.env.BASE_URL}cms-visual-review/`;

const brands = [
  { brand: "Carrabba’s", image: "vertical-carrabbas.webp", alias: "pomodoro-red-600", color: "#a31c20", font: "Queens Medium" },
  { brand: "Outback", image: "vertical-outback.webp", alias: "burgundy-red-600", color: "#851d1e", font: "Big Bloke Regular" },
  { brand: "Bonefish Grill", image: "vertical-bonefish.webp", alias: "teal-green-600", color: "#407b7f", font: "GT Walsheim Regular" },
];

const matrixOrder = [brands[1], brands[0], brands[2]];

type Visual = { label: string; src: string; wide?: string };
type Localized = { locale: Locale };

function useOverlay(locale: Locale) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [selected, select] = useState<Visual | null>(null);

  function open(visual: Visual, from: HTMLButtonElement) {
    trigger.current = from;
    select(visual);
  }

  function close() {
    dialog.current?.close();
    select(null);
    trigger.current?.focus({ preventScroll: true });
  }

  useLayoutEffect(() => {
    if (!selected || !dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    closeButton.current?.focus();
  }, [selected]);

  return {
    open,
    overlay: (
      <dialog ref={dialog} aria-label={selected?.label} onCancel={event => { event.preventDefault(); close(); }} className="cms-review-dialog">
        {selected && <>
          <div className="cms-review-dialog-bar">
            <strong>{selected.label}</strong>
            <button type="button" ref={closeButton} onClick={close} aria-label={content[locale].close}><X size={18} aria-hidden="true" /></button>
          </div>
          <picture>
            {selected.wide && <source media="(min-width: 48rem)" srcSet={assets + selected.wide} />}
            <img src={assets + selected.src} alt={selected.label} />
          </picture>
        </>}
      </dialog>
    ),
  };
}

export function CmsRewardsCover({ title, locale }: Localized & { title: string }) {
  const copy = content[locale];
  const { open, overlay } = useOverlay(locale);
  return (
    <header className="mb-10 md:mb-14" id="cms-rewards-preview">
      <h1 className="mb-3 text-3xl leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
      <p className="mb-6 text-base leading-relaxed text-[#666] sm:text-lg lg:text-xl">{copy.coverLine}</p>
      <figure>
        <div className="cms-cover cms-rewards-vertical">
          <div className="cms-cover__art">
            {brands.map((brand, index) => (
              <button
                key={brand.brand}
                type="button"
                aria-label={`${copy.zoom} Dine Rewards: ${brand.brand}`}
                aria-haspopup="dialog"
                className={`cms-cover__tile cms-cover__tile--${index}`}
                onClick={event => open({ label: `Dine Rewards · ${brand.brand}`, src: brand.image }, event.currentTarget)}
              >
                <img src={assets + brand.image} alt="" />
              </button>
            ))}
          </div>
          <div className="cms-cover__brands" aria-hidden="true">
            <span>Carrabba’s</span><span>Outback</span><span>Bonefish</span>
          </div>
        </div>
        <figcaption className="cms-rewards-caption">
          <strong>{copy.coverCaption}</strong>
          <p>{copy.coverDetail}</p>
          <span><Maximize2 size={13} aria-hidden="true" /> {copy.zoomHint}</span>
        </figcaption>
      </figure>
      {overlay}
    </header>
  );
}

export function CmsBrandModes({ locale }: Localized) {
  const copy = content[locale];
  return (
    <section className="cms-brand-modes" aria-labelledby="cms-brand-modes-heading">
      <p className="cms-fields-kicker">{copy.system}</p>
      <h2 id="cms-brand-modes-heading">{copy.modeTitle}</h2>
      <p className="cms-fields-intro">{copy.modeDetail}</p>
      <div className="cms-brand-modes-grid">
        <figure className="cms-brand-matrix">
          <table>
            <caption>{copy.tokenCaption}</caption>
            <thead><tr><th scope="col">Token</th>{matrixOrder.map(({ brand }) => <th key={brand} scope="col">{brand}</th>)}</tr></thead>
            <tbody>
              <tr>
                <th scope="row">Medium</th>
                {matrixOrder.map(({ brand, alias, color }) => <td key={brand}>
                  <span className="cms-brand-swatch" style={{ backgroundColor: color }} aria-hidden="true" />
                  <span className="cms-brand-alias">{alias}</span>
                </td>)}
              </tr>
              <tr>
                <th scope="row">Headline <span className="cms-brand-alias">{copy.fontRow}</span></th>
                {matrixOrder.map(({ brand, font }) => <td className="cms-brand-font" key={brand}>{font}</td>)}
              </tr>
            </tbody>
          </table>
          <figcaption>{copy.matrixCaption}</figcaption>
        </figure>
        <figure className="cms-brand-selector">
          <img src={assets + "figma-brand-selector.jpg"} width="468" height="326" loading="lazy" alt={copy.selectorAlt} />
          <figcaption>{copy.selectorCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function CmsEditableFields({ locale }: Localized) {
  const copy = content[locale];
  const { open, overlay } = useOverlay(locale);
  const visual = { label: copy.exampleAlt, src: brands[1].image, wide: "rewards-outback.webp" };
  return (
    <section className="cms-fields" id="cms-fields-preview" aria-labelledby="cms-fields-heading">
      <p className="cms-fields-kicker">Dine Rewards</p>
      <h2 id="cms-fields-heading">{copy.editTitle}</h2>
      <p className="cms-fields-intro">{copy.editDetail}</p>
      <div className="cms-fields-grid">
        <figure>
          <button type="button" className="cms-fields-image" aria-label={`${copy.zoom}: ${copy.exampleAlt}`} aria-haspopup="dialog" onClick={event => open(visual, event.currentTarget)}>
            <picture>
              <source media="(min-width: 48rem)" srcSet={assets + visual.wide} />
              <img src={assets + visual.src} alt={copy.exampleAlt} loading="lazy" />
            </picture>
            <span aria-hidden="true" className="cms-field-pin cms-field-pin-1">1</span>
            <span aria-hidden="true" className="cms-field-pin cms-field-pin-2">2</span>
            <span aria-hidden="true" className="cms-field-pin cms-field-pin-3">3</span>
          </button>
          <figcaption>{copy.published}</figcaption>
        </figure>
        <ol className="cms-fields-key">
          {copy.fields.map(([title, detail], index) => <li key={title}>
            <span className="cms-field-number" aria-hidden="true">{index + 1}</span>
            <div><strong>{title}</strong><p>{detail}</p></div>
          </li>)}
        </ol>
      </div>
      {overlay}
    </section>
  );
}
