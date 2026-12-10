import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import { FarmScene3D } from "./three/FarmScene3D";

const BASE = "/alternative01";

export function AltFooter() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden border-t border-forest/15 bg-forest-dark text-cream/90"
      role="contentinfo"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-ginger/15 blur-3xl"
        aria-hidden="true"
      />
      <div className="pointer-events-none absolute -left-8 -bottom-10 hidden opacity-30 sm:block">
        <FarmScene3D kind="sun-terraces" ambient className="h-44 w-44" speed={0.5} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div>
            <Link to={BASE} className="brand-wordmark text-2xl text-cream">
              {t("brand")}
            </Link>
            <p className="mt-1 text-xs text-cream/65">{t("footer.note")}/alternative01</p>
          </div>
          <nav className="flex flex-wrap justify-center gap-5 text-sm">
            <Link className="transition-colors hover:text-white" to={BASE}>
              {t("nav.home")}
            </Link>
            <Link className="transition-colors hover:text-white" to={`${BASE}/story`}>
              {t("nav.story")}
            </Link>
            <Link className="transition-colors hover:text-white" to={`${BASE}/how-we-work`}>
              {t("nav.howWeWork")}
            </Link>
            <Link className="transition-colors hover:text-white" to={`${BASE}/contact`}>
              {t("nav.contact")}
            </Link>
          </nav>
        </div>

        <div className="mt-8 border-t border-cream/10 pt-6 text-center text-xs text-cream/65">
          © {year} {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}
