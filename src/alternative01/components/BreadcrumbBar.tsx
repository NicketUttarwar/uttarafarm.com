import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";

const SUBPAGE_LABEL_KEY: Record<string, string> = {
  story: "nav.story",
  timeline: "nav.story",
  impact: "nav.story",
  "how-we-work": "nav.howWeWork",
  contact: "nav.contact",
};

export function BreadcrumbBar() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  const trimmed = pathname.replace(/^\/alternative01\/?/, "").replace(/\/$/, "");
  const labelKey = trimmed ? SUBPAGE_LABEL_KEY[trimmed] : undefined;

  return (
    <div className="border-b border-forest/8 bg-white/50 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-xs text-earth/75 sm:px-6">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
          <Link to="/" className="transition-colors hover:text-forest">
            uttarafarm.com
          </Link>
          <span aria-hidden="true" className="text-earth/40">/</span>
          {trimmed ? (
            <Link to="/alternative01" className="font-medium text-forest/85 transition-colors hover:text-forest">
              alternative01
            </Link>
          ) : (
            <span className="font-semibold text-forest" aria-current="page">
              alternative01
            </span>
          )}
          {trimmed && (
            <>
              <span aria-hidden="true" className="text-earth/40">/</span>
              <span className="font-semibold text-forest" aria-current="page">
                {labelKey ? `${trimmed} (${t(labelKey)})` : trimmed}
              </span>
            </>
          )}
        </nav>
      </div>
    </div>
  );
}
