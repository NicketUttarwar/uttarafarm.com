import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";

const BASE = "/alternative01";

const navItems = [
  { labelKey: "nav.home", to: BASE, end: true },
  { labelKey: "nav.story", to: `${BASE}/story`, end: false },
  { labelKey: "nav.howWeWork", to: `${BASE}/how-we-work`, end: false },
  { labelKey: "nav.contact", to: `${BASE}/contact`, end: false },
] as const;

export function AltHeader() {
  const { locale, setLocale, t } = useLanguage();
  const isMarathi = locale === "mr";

  return (
    <header
      className="sticky top-0 z-50 border-b border-forest/10 bg-[#f8f5ee]/85 backdrop-blur-xl"
      role="banner"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to={BASE} className="group flex items-center gap-2.5">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-forest to-[#2a6f44] text-sm font-bold text-cream shadow-sm transition-transform duration-300 group-hover:scale-105"
            aria-hidden="true"
          >
            U
          </span>
          <span className="brand-wordmark text-xl text-forest sm:text-2xl">
            {t("brand")}
          </span>
        </Link>

        <nav
          className="flex flex-1 flex-wrap items-center justify-end gap-1 sm:gap-2"
          aria-label={t("a11y.primaryNav")}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive
                  ? "rounded-full bg-forest px-3.5 py-1.5 text-sm font-semibold text-cream shadow-sm transition-colors"
                  : "rounded-full px-3.5 py-1.5 text-sm font-medium text-earth/90 transition-colors hover:bg-forest/10 hover:text-forest"
              }
            >
              {t(item.labelKey)}
            </NavLink>
          ))}

          {/* Tactile Marathi / English Language Slider */}
          <div
            className="relative ml-2 inline-grid grid-cols-2 items-center rounded-full border border-forest/20 bg-white/90 p-0.5 shadow-inner"
            role="group"
            aria-label={t("a11y.languageToggle")}
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-gradient-to-r from-forest to-[#25663e] shadow-sm transition-transform duration-300 ease-out ${
                isMarathi ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={!isMarathi}
              className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                !isMarathi ? "text-cream" : "text-earth/80 hover:text-forest"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLocale("mr")}
              aria-pressed={isMarathi}
              className={`relative z-10 cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                isMarathi ? "text-cream" : "text-earth/80 hover:text-forest"
              }`}
            >
              मराठी
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
