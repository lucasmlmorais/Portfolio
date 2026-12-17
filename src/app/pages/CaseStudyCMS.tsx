import { CaseStudyNextSteps } from "../components/CaseStudyNextSteps";
import { Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { ImageModal } from "../components/ImageModal";
import { Reveal } from "../components/Reveal";
import { ReadingProgress } from "../components/ReadingProgress";
import { useLocale, useTranslations } from "../../i18n/context";
import cmsHero from "../../imports/case-studies/cms-intro.png";
import { CmsMobileHero } from "../components/CmsMobileHero";
import cmsShowcase1 from "../../imports/case-studies/cms-showcase-1.png";
import cmsShowcase2 from "../../imports/case-studies/cms-showcase-2.png";
import cmsProblemDesktopEn from "../../imports/case-studies/cms-problem-en.png";
import cmsProblemDesktopPtBr from "../../imports/case-studies/cms-problem-pt-br.png";
import cmsProblemDesktopEs from "../../imports/case-studies/cms-problem-es.png";
import cmsProblemMobileEn from "../../imports/case-studies/cms-problem-mobile-en.png";
import cmsProblemMobilePtBr from "../../imports/case-studies/cms-problem-mobile-pt-br.png";
import cmsProblemMobileEs from "../../imports/case-studies/cms-problem-mobile-es.png";
import cmsStrategicDesktopEn from "../../imports/case-studies/cms-strategic-desktop-en.png";
import cmsStrategicDesktopPtBr from "../../imports/case-studies/cms-strategic-desktop-pt-br.png";
import cmsStrategicDesktopEs from "../../imports/case-studies/cms-strategic-desktop-es.png";
import cmsStrategicMobileEn from "../../imports/case-studies/cms-strategic-mobile-en.png";
import cmsStrategicMobilePtBr from "../../imports/case-studies/cms-strategic-mobile-pt-br.png";
import cmsStrategicMobileEs from "../../imports/case-studies/cms-strategic-mobile-es.png";

const cmsProblemDesktop = {
  "pt-br": cmsProblemDesktopPtBr,
  en: cmsProblemDesktopEn,
  es: cmsProblemDesktopEs,
};

const cmsProblemMobile = {
  "pt-br": cmsProblemMobilePtBr,
  en: cmsProblemMobileEn,
  es: cmsProblemMobileEs,
};

const cmsStrategicDesktop = {
  "pt-br": cmsStrategicDesktopPtBr,
  en: cmsStrategicDesktopEn,
  es: cmsStrategicDesktopEs,
};

const cmsStrategicMobile = {
  "pt-br": cmsStrategicMobilePtBr,
  en: cmsStrategicMobileEn,
  es: cmsStrategicMobileEs,
};

export function CaseStudyCMS() {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null);
  const t = useTranslations().caseStudyCMS;
  const locale = useLocale();
  const { common } = useTranslations();

  return (
    <>
      <ReadingProgress />
      <ImageModal
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
        imageSrc={modalImage?.src || ""}
        imageAlt={modalImage?.alt || ""}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24">
      <Link
        to={`/${locale}/work`}
        className="inline-flex items-center gap-2 text-sm text-[#666] hover:text-[#2a2a2a] transition-colors mb-8 sm:mb-12"
      >
        <ArrowLeft size={14} />
        {common.backToWork}
      </Link>

      <CmsMobileHero {...t.mobileHero} />

      <div className="hidden md:block">
        <h1 className="text-4xl lg:text-5xl mb-6 tracking-tight leading-tight">
          {t.title}
        </h1>
        <p className="text-xl text-[#666] mb-12 leading-relaxed">
          {t.subtitle}
        </p>

        <div
          className="rounded-sm mb-16 overflow-hidden cursor-pointer hover:opacity-95 transition-opacity"
          onClick={() => setModalImage({ src: cmsHero, alt: t.title })}
        >
          <picture>
            <source media="(min-width: 48rem)" srcSet={cmsHero} />
            <img
              src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
              alt={t.title}
              width={1630}
              height={965}
              className="w-full h-auto"
            />
          </picture>
        </div>
      </div>

      {/* Overview */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.overview.heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-sm text-[#888] mb-2">{t.overview.yearLabel}</h3>
            <p className="text-lg">{t.overview.year}</p>
          </div>
          <div>
            <h3 className="text-sm text-[#888] mb-2">{t.overview.roleLabel}</h3>
            <p className="text-lg">{t.overview.role}</p>
          </div>
          <div>
            <h3 className="text-sm text-[#888] mb-2">{t.overview.domainLabel}</h3>
            <p className="text-lg">{t.overview.domain}</p>
          </div>
        </div>
        <p className="text-[#666] leading-relaxed">{t.overview.body}</p>
      </section>
      </Reveal>

      {/* Showcase */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-sm overflow-hidden cursor-pointer hover:opacity-95 transition-opacity"
            onClick={() => setModalImage({ src: cmsShowcase1, alt: t.title })}
          >
            <img
              src={cmsShowcase1}
              alt={t.title}
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
          </div>
          <div
            className="rounded-sm overflow-hidden cursor-pointer hover:opacity-95 transition-opacity"
            onClick={() => setModalImage({ src: cmsShowcase2, alt: t.title })}
          >
            <img
              src={cmsShowcase2}
              alt={t.title}
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>
      </Reveal>

      {/* Problem */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.problem.heading}</h2>
        {t.problem.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-[#666] leading-relaxed mb-4">
            {paragraph}
          </p>
        ))}
        <div
          className="rounded-sm mt-8 overflow-hidden cursor-pointer hover:opacity-95 transition-opacity"
          onClick={() => setModalImage({ src: cmsProblemDesktop[locale], alt: t.problem.heading })}
        >
          <img
            src={cmsProblemMobile[locale]}
            alt={t.problem.heading}
            loading="lazy"
            decoding="async"
            className="w-full h-auto md:hidden"
          />
          <img
            src={cmsProblemDesktop[locale]}
            alt={t.problem.heading}
            loading="lazy"
            decoding="async"
            className="hidden w-full h-auto md:block"
          />
        </div>
      </section>
      </Reveal>

      {/* My Role */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.role.heading}</h2>
        <p className="text-[#666] leading-relaxed mb-4">{t.role.intro}</p>
        <ul className="space-y-3 text-[#666] leading-relaxed">
          {t.role.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-[#2a2a2a] mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
      </Reveal>

      {/* Constraints */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.constraints.heading}</h2>
        <ul className="space-y-3 text-[#666] leading-relaxed">
          {t.constraints.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-[#2a2a2a] mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
      </Reveal>

      {/* Strategic Approach */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.approach.heading}</h2>
        <p className="text-[#666] leading-relaxed mb-6">{t.approach.intro}</p>
        {t.approach.boxes.map((box) => (
          <div key={box.title} className="bg-[#f0f0ec] p-6 rounded-sm mb-6">
            <h3 className="text-lg mb-3 tracking-tight">{box.title}</h3>
            <p className="text-[#666] leading-relaxed">{box.body}</p>
          </div>
        ))}
        <div
          className="rounded-sm mt-8 overflow-hidden cursor-pointer hover:opacity-95 transition-opacity"
          onClick={() => setModalImage({ src: cmsStrategicDesktop[locale], alt: t.approach.boxes[0].title })}
        >
          <img
            src={cmsStrategicMobile[locale]}
            alt={t.approach.boxes[0].title}
            loading="lazy"
            decoding="async"
            className="w-full h-auto md:hidden"
          />
          <img
            src={cmsStrategicDesktop[locale]}
            alt={t.approach.boxes[0].title}
            loading="lazy"
            decoding="async"
            className="hidden w-full h-auto md:block"
          />
        </div>
      </section>
      </Reveal>

      {/* Key Design Decisions */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.decisions.heading}</h2>
        <div className="space-y-8">
          {t.decisions.items.map((item) => (
            <div key={item.title}>
              <h3 className="text-lg mb-3 tracking-tight">{item.title}</h3>
              <p className="text-[#666] leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      {/* Outcomes */}
      <Reveal>
      <section className="mb-12 sm:mb-16 pb-12 sm:pb-16 border-b border-[#e5e5e0]">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.outcomes.heading}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {t.outcomes.stats.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08}>
              <div className="bg-[#f0f0ec] p-6 rounded-sm h-full">
                <div className="text-3xl mb-2">{item.stat}</div>
                <p className="text-[#666]">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-[#666] leading-relaxed">{t.outcomes.closing}</p>
      </section>
      </Reveal>

      {/* Learnings */}
      <Reveal>
      <section className="mb-12 sm:mb-16">
        <h2 className="text-xl sm:text-2xl mb-4 sm:mb-6 tracking-tight">{t.learnings.heading}</h2>
        <ul className="space-y-4 text-[#666] leading-relaxed">
          {t.learnings.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-[#2a2a2a] mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
      </Reveal>
      <CaseStudyNextSteps next="ordering" />
    </div>
    </>
  );
}
