import type { Locale } from "../../i18n";

const resumeFiles = {
  "pt-br": "Lucas_Morais_Curriculo_PT-BR.pdf",
  en: "Lucas_Morais_Resume.pdf",
  es: "Lucas_Morais_Curriculum_ES.pdf",
} satisfies Record<Locale, string>;

export function getResumeDownload(locale: Locale) {
  const filename = resumeFiles[locale];

  return {
    href: `${import.meta.env.BASE_URL}${filename}`,
    download: filename,
  };
}
