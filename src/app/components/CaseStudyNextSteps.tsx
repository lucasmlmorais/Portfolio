import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { useLocale, useTranslations } from "../../i18n/context";
import { PAGE_PATHS } from "../../routing";

const casePaths = {
  cms: PAGE_PATHS.cmsMigration,
  ordering: PAGE_PATHS.orderingOptimization,
} as const;

export function CaseStudyNextSteps({ next }: { next: keyof typeof casePaths }) {
  const locale = useLocale();
  const t = useTranslations();

  return (
    <nav
      aria-label={t.common.keepExploring}
      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#e5e5e0] pt-6 sm:pt-8"
    >
      <Link
        to={`/${locale}/${casePaths[next]}`}
        state={{ focusPageStart: true }}
        className="group inline-flex items-center justify-between gap-4 rounded-sm border border-[#e5e5e0] px-4 py-3 hover:border-[#2a2a2a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a2a2a] transition-colors"
      >
        <span>
          <span className="block text-sm text-[#666] mb-1">{t.common.nextCase}</span>
          <span className="block group-hover:underline group-focus-visible:underline">
            {t.home.projects[next].title}
          </span>
        </span>
        <ArrowRight size={16} className="shrink-0" aria-hidden="true" />
      </Link>
      <Link
        to={`/${locale}/${PAGE_PATHS.contact}`}
        state={{ focusPageStart: true }}
        className="inline-flex shrink-0 items-center justify-center rounded-sm bg-[#2a2a2a] text-[#fafaf8] px-5 py-3 hover:bg-[#444] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2a2a2a] transition-colors"
      >
        {t.common.getInTouch}
      </Link>
    </nav>
  );
}
