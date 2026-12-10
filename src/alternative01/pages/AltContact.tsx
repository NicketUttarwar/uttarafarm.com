import { useLanguage } from "../../contexts/LanguageContext";
import { Reveal } from "../components/Reveal";
import { FarmScene3D } from "../components/three/FarmScene3D";

const WHATSAPP_DIGITS = "918356070425";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_DIGITS}`;

export function AltContact() {
  const { t } = useLanguage();

  return (
    <article className="relative overflow-hidden bg-[#f8f5ee] py-12 sm:py-20">
      <div className="pointer-events-none absolute -left-14 bottom-4 hidden opacity-40 lg:block">
        <FarmScene3D kind="sun-terraces" ambient className="h-56 w-56" speed={0.65} />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <header className="grid gap-8 rounded-3xl border border-forest/10 bg-white/90 p-7 shadow-sm backdrop-blur-md sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full border border-ginger/25 bg-[#f8f5ee] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ginger">
                {t("contactPage.badge")}
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-forest sm:text-5xl">
                {t("contactPage.title")}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-earth/90">
                {t("contactPage.lead")}
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-forest/10 bg-gradient-to-br from-[#fdf9f0] to-[#e6efe8]">
                <FarmScene3D kind="contact-connect" className="h-44 w-full sm:h-48" speed={0.85} />
              </div>
            </div>
          </header>
        </Reveal>

        <Reveal delayMs={90}>
          <section className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-forest/12 bg-white/95 p-6 shadow-sm backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-ginger">
                {t("contactPage.primaryContactLabel")}
              </p>
              <p className="mt-3 text-2xl font-bold text-forest">
                {t("contact.personName")}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-earth/80">
                {t("contact.intro")}
              </p>
            </div>

            <a
              href="mailto:vijay@uttarwar.com"
              className="group flex flex-col justify-between rounded-3xl border border-forest/12 bg-white/95 p-6 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:border-forest hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-ginger">
                {t("contact.emailLabel")}
              </p>
              <p className="mt-4 break-all text-lg font-bold text-forest group-hover:underline">
                {t("contact.emailValue")}
              </p>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-3xl border border-forest/15 bg-forest p-6 text-cream shadow-sm transition hover:-translate-y-1 hover:bg-forest-dark hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-cream/75">
                {t("contact.whatsappLabel")}
              </p>
              <div className="mt-4">
                <p className="text-lg font-bold text-white">{t("contact.phoneValue")}</p>
                <p className="mt-1 text-xs text-cream/80">{t("contact.phoneNote")}</p>
                <p className="mt-3 text-xs font-semibold text-[#f7c873] group-hover:underline">
                  {t("contact.whatsappCta")} →
                </p>
              </div>
            </a>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
