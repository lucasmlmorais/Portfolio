import { Link } from "react-router";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import cmsThumbnail from "../../imports/web-portfolio-cms-1.png";
import orderingThumbnail from "../../imports/web-portfolio-2.jpg";
import profileImage from "../../imports/profile-1.jpg";
import { PAGE_PATHS } from "../../routing";
import { Reveal } from "../components/Reveal";
import { SpotlightGlow } from "../components/SpotlightGlow";
import { handleSpotlightMove } from "../lib/spotlight";
import { useLocale, useTranslations } from "../../i18n/context";

const featuredProjects = [
  { key: "cms", path: PAGE_PATHS.cmsMigration, image: cmsThumbnail, metric: "60%" },
  { key: "ordering", path: PAGE_PATHS.orderingOptimization, image: orderingThumbnail, metric: "6% → 8%" },
] as const;

export function Home() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Hero Section */}
      <section className="py-10 sm:py-12 md:py-14 border-b border-[#e5e5e0]">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm text-[#666]">{t.home.openToWork}</span>
          </div>
          <p className="text-sm text-[#666] mb-3">{t.home.heroRole}</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4 sm:mb-6 leading-tight">
            {t.home.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-[#666] mb-6 sm:mb-8 leading-relaxed">
            {t.home.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="#selected-work"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-[#2a2a2a] text-[#fafaf8] rounded-sm hover:bg-[#444] transition-colors text-sm sm:text-base"
            >
              {t.common.viewSelectedWork}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}Lucas_Morais_Resume.pdf`}
              download="Lucas_Morais_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 border border-[#2a2a2a] text-[#2a2a2a] rounded-sm hover:bg-[#f0f0ec] transition-colors text-sm sm:text-base"
            >
              <Download size={16} />
              {t.common.downloadResume}
            </a>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section
        id="selected-work"
        tabIndex={-1}
        aria-labelledby="selected-work-heading"
        className="scroll-mt-20 md:scroll-mt-28 py-8 sm:py-10 md:py-12 border-b border-[#e5e5e0]"
      >
        <h2 id="selected-work-heading" className="text-2xl sm:text-3xl mb-6 sm:mb-8 tracking-tight">
          {t.home.featuredWorkTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {featuredProjects.map(({ key, path, image, metric }) => {
            const project = t.home.projects[key];
            return (
              <Link
                key={key}
                to={`/${locale}/${path}`}
                state={{ focusPageStart: true }}
                onMouseMove={handleSpotlightMove}
                className="group relative flex flex-col border border-[#e5e5e0] rounded-sm overflow-hidden hover:border-[#2a2a2a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a2a2a] transition-colors"
              >
                <SpotlightGlow />
                <div className="grow p-5 sm:p-6">
                  <p className="mb-3 flex flex-wrap items-baseline gap-x-2 text-[#2a2a2a]">
                    <span className="text-2xl tracking-tight tabular-nums">{metric}</span>
                    <span className="text-sm text-[#666]">{project.outcomeLabel}</span>
                  </p>
                  <h3 className="text-lg sm:text-xl mb-2 tracking-tight group-hover:underline group-focus-visible:underline">
                    {project.title}
                  </h3>
                  <p className="text-[#666] text-sm leading-relaxed">{project.blurb}</p>
                </div>
                <div className="aspect-video overflow-hidden">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* What I Bring */}
      <section className="py-12 sm:py-16 md:py-24 border-b border-[#e5e5e0]">
        <Reveal>
          <h2 className="text-2xl sm:text-3xl mb-8 sm:mb-12 tracking-tight">{t.home.howIWorkTitle}</h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {t.home.pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 0.08}>
              <h3 className="text-xl mb-3 tracking-tight">{pillar.title}</h3>
              <p className="text-[#666] leading-relaxed">{pillar.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Short Bio */}
      <section className="py-12 sm:py-16 md:py-24">
        <h2 className="text-2xl sm:text-3xl mb-8 sm:mb-12 tracking-tight">{t.home.aboutTitle}</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <Reveal className="lg:col-span-2">
            {t.home.bioParagraphs.map((paragraph) => (
              <p key={paragraph} className="text-lg text-[#666] leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
            <Link
              to={`/${locale}/about`}
              className="inline-flex items-center gap-2 text-sm text-[#2a2a2a] hover:text-[#666] transition-colors"
            >
              {t.home.moreAboutMe}
              <ArrowRight size={14} />
            </Link>
          </Reveal>
          <Reveal delay={0.1} className="aspect-square rounded-sm overflow-hidden">
            <img
              src={profileImage}
              alt="Profile photo"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
