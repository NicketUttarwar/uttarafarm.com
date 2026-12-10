import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";

export function AltNotFound() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-ginger">404</p>
      <h1 className="mt-3 text-3xl font-bold text-forest sm:text-4xl">
        {t("notFound.title")}
      </h1>
      <p className="mt-3 text-earth/90">{t("notFound.description")}</p>
      <Link
        to="/alternative01"
        className="mt-7 inline-block rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-forest-dark"
      >
        {t("notFound.backHome")}
      </Link>
    </div>
  );
}
