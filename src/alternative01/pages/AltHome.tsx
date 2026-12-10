import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import { Reveal } from "../components/Reveal";
import { HeroFieldCanvas } from "../components/three/HeroFieldCanvas";
import { FarmScene3D, type FarmModelKind } from "../components/three/FarmScene3D";

type Video = {
  id: string;
  thumb: "maxresdefault" | "hqdefault";
  letterboxed?: boolean;
};

const FEATURED: Video = { id: "8vcAoLdRxCs", thumb: "maxresdefault", letterboxed: true };

const ROOTS: { video: Video; labelKey: string }[] = [
  { video: { id: "fWd443oaa6o", thumb: "hqdefault" }, labelKey: "videos.roots.part1" },
  { video: { id: "pQxM71xVnHA", thumb: "maxresdefault", letterboxed: true }, labelKey: "videos.roots.part2" },
];

const PODCAST: { video: Video; labelKey: string }[] = [
  { video: { id: "tZDYtV3o3p8", thumb: "maxresdefault" }, labelKey: "videos.podcast.short" },
  { video: { id: "OE365-Wxyic", thumb: "maxresdefault" }, labelKey: "videos.podcast.long" },
];

const PHONE_DIGITS_FALLBACK = "918356070425";

function AltLiteYouTube({
  video,
  title,
  large = false,
}: {
  video: Video;
  title: string;
  large?: boolean;
}) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-forest-dark shadow-lg ring-1 ring-black/10">
      {playing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
          aria-label={`${t("videos.play")}: ${title}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${video.id}/${video.thumb}.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition duration-500 group-hover:brightness-90 ${
              video.letterboxed ? "scale-[1.14] group-hover:scale-[1.17]" : "group-hover:scale-[1.03]"
            }`}
          />
          <span
            className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90"
            aria-hidden="true"
          />
          <span
            className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ginger/95 text-white shadow-2xl ring-4 ring-white/25 backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-ginger ${
              large ? "h-20 w-20" : "h-14 w-14"
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className={large ? "ml-1 h-9 w-9" : "ml-0.5 h-6 w-6"} fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}

export function AltHome() {
  const { locale, t } = useLanguage();
  const isMr = locale === "mr";

  const email = t("contact.emailValue");
  const phoneDisplay = t("contact.phoneValue");
  const digits = phoneDisplay.replace(/\D/g, "") || PHONE_DIGITS_FALLBACK;
  const waUrl = `https://wa.me/${digits}`;

  const pillars: ReadonlyArray<{
    num: string;
    titleKey: string;
    bodyKey: string;
    accent: string;
    model: FarmModelKind;
  }> = [
    {
      num: "01",
      titleKey: "pillars.knowledge.title",
      bodyKey: "pillars.knowledge.body",
      accent: "from-[#d98a1c]/15 to-transparent",
      model: "sprout",
    },
    {
      num: "02",
      titleKey: "pillars.infrastructure.title",
      bodyKey: "pillars.infrastructure.body",
      accent: "from-forest/15 to-transparent",
      model: "soil-prism",
    },
    {
      num: "03",
      titleKey: "pillars.markets.title",
      bodyKey: "pillars.markets.body",
      accent: "from-ginger/15 to-transparent",
      model: "market-globe",
    },
  ];

  return (
    <div className="bg-[#f8f5ee]">
      {/* 1. 3D Interactive Hero */}
      <section
        id="top"
        className="relative min-h-[540px] overflow-hidden border-b border-forest/10 bg-gradient-to-b from-[#f8f5ee] via-[#f4efe2] to-[#ede6d6] sm:min-h-[600px]"
        aria-labelledby="alt-hero-heading"
      >
        <HeroFieldCanvas />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#f8f5ee]/95 via-[#f8f5ee]/75 to-transparent md:via-[#f8f5ee]/55"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-ginger/25 bg-white/85 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ginger shadow-sm backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-ginger" aria-hidden="true" />
                {t("hero.eyebrow")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white/80 px-3 py-1 text-xs font-medium text-forest backdrop-blur-md">
                {isMr ? "भांब · राळेगाव · विदर्भ" : "Bhamb · Ralegaon · Vidarbha"}
              </span>
            </div>

            <h1
              id="alt-hero-heading"
              className="mt-5 text-3xl font-bold leading-[1.12] tracking-tight text-forest sm:text-5xl lg:text-[3.25rem]"
            >
              {t("hero.title")}
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-earth/95 sm:text-xl">
              {t("hero.subtitle")}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#support"
                className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-base font-semibold text-cream shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-lg"
              >
                {t("hero.ctaPrimary")}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-forest/25 bg-white/80 px-6 py-3 text-base font-semibold text-forest backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-forest hover:bg-white"
              >
                {t("hero.ctaSecondary")}
              </a>
              <Link
                to="/alternative01/how-we-work"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold text-forest/90 transition hover:bg-forest/8 hover:text-forest"
              >
                {t("nav.howWeWork")}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission — with rotating 3D sapling on the left */}
      <section
        id="mission"
        className="relative scroll-mt-20 overflow-hidden border-b border-forest/10 py-16 sm:py-24"
        aria-labelledby="alt-mission-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-forest/10 bg-white/85 p-7 shadow-sm backdrop-blur-md sm:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="flex flex-col items-start lg:col-span-5">
                  <div className="mb-4 overflow-hidden rounded-2xl border border-forest/10 bg-gradient-to-br from-[#f8f5ee] to-[#e6efe8] p-2">
                    <FarmScene3D kind="sun-terraces" className="h-36 w-40 sm:h-40 sm:w-44" speed={0.8} />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                    {t("nav.mission")}
                  </p>
                  <h2
                    id="alt-mission-heading"
                    className="mt-2 text-2xl font-bold tracking-tight text-forest sm:text-3xl lg:text-4xl"
                  >
                    {t("mission.title")}
                  </h2>
                </div>
                <div className="space-y-5 text-lg leading-relaxed text-earth/95 lg:col-span-7">
                  <p>{t("mission.p1")}</p>
                  <p>{t("mission.p2")}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Videos — with ambient 3D terraced fields (top-right) & rhizome (bottom-left) */}
      <section
        id="videos"
        className="relative scroll-mt-20 overflow-hidden border-b border-forest/10 bg-gradient-to-b from-[#f8f5ee] to-[#f1ece0] py-16 sm:py-24"
        aria-labelledby="alt-videos-heading"
      >
        {/* Top-right ambient 3D traditional Indian wooden bullock cart & plough */}
        <div className="pointer-events-none absolute -right-6 top-4 hidden opacity-85 lg:block">
          <FarmScene3D kind="bullock-plough" ambient className="h-72 w-72" speed={0.85} />
        </div>
        {/* Bottom-left ambient 3D Bhamb farm plot */}
        <div className="pointer-events-none absolute -left-10 bottom-8 hidden opacity-45 lg:block">
          <FarmScene3D kind="sun-terraces" ambient className="h-60 w-60" speed={0.65} />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                {t("videos.eyebrow")}
              </p>
              <h2
                id="alt-videos-heading"
                className="mt-2 text-2xl font-bold tracking-tight text-forest sm:text-4xl"
              >
                {t("videos.title")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-earth/90">
                {t("videos.intro")}
              </p>
            </div>
          </Reveal>

          {/* Featured interview */}
          <Reveal delayMs={80}>
            <div className="mt-10 overflow-hidden rounded-3xl bg-gradient-to-br from-forest-dark via-forest to-[#1d5a36] p-5 shadow-2xl ring-1 ring-white/10 sm:p-8">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <AltLiteYouTube video={FEATURED} title={t("videos.featured.title")} large />
                </div>
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center rounded-full bg-ginger px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
                    {t("videos.featured.badge")}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-cream sm:text-3xl">
                    {t("videos.featured.title")}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-cream/85 sm:text-lg">
                    {t("videos.featured.body")}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Video groups */}
          <div className="mt-10 grid gap-8">
            <Reveal delayMs={120}>
              <div className="rounded-3xl border border-forest/10 bg-white/85 p-6 shadow-sm backdrop-blur-md sm:p-8">
                <h3 className="text-xl font-bold text-forest sm:text-2xl">
                  {t("videos.roots.title")}
                </h3>
                <p className="mt-2 max-w-3xl text-base leading-relaxed text-earth/90">
                  {t("videos.roots.body")}
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {ROOTS.map(({ video, labelKey }) => (
                    <figure key={video.id} className="group">
                      <AltLiteYouTube video={video} title={t(labelKey)} />
                      <figcaption className="mt-3 text-sm font-semibold text-forest">
                        {t(labelKey)}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={160}>
              <div className="rounded-3xl border border-forest/10 bg-white/85 p-6 shadow-sm backdrop-blur-md sm:p-8">
                <h3 className="text-xl font-bold text-forest sm:text-2xl">
                  {t("videos.podcast.title")}
                </h3>
                <p className="mt-2 max-w-3xl text-base leading-relaxed text-earth/90">
                  {t("videos.podcast.body")}
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {PODCAST.map(({ video, labelKey }) => (
                    <figure key={video.id} className="group">
                      <AltLiteYouTube video={video} title={t(labelKey)} />
                      <figcaption className="mt-3 text-sm font-semibold text-forest">
                        {t(labelKey)}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Why Turmeric & Ginger + Focal 3D Turmeric & Ginger Rhizome Sculpture */}
      <section
        id="ginger"
        className="relative scroll-mt-20 overflow-hidden border-b border-forest/10 bg-white py-16 sm:py-24"
        aria-labelledby="alt-ginger-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                  {t("nav.ginger")}
                </p>
                <h2
                  id="alt-ginger-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-forest sm:text-4xl"
                >
                  {t("ginger.title")}
                </h2>
                <p className="mt-6 text-xl font-medium leading-relaxed text-forest/90">
                  {t("ginger.lead")}
                </p>
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-earth/95">
                  <p>{t("ginger.p1")}</p>
                  <p>{t("ginger.p2")}</p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-3xl border border-ginger/20 bg-gradient-to-br from-[#fdf9f0] via-[#f7eedc] to-[#efe3c8] p-4 shadow-inner">
                  <FarmScene3D kind="rhizome" className="h-64 w-full sm:h-72" speed={0.95} />
                  <p className="mt-1 text-center text-xs font-semibold uppercase tracking-wider text-earth/75">
                    {isMr ? "हळद व आलं · विदर्भ" : "Turmeric & Ginger Rhizomes · Vidarbha"}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. What We Provide — Each Pillar Card Features Its Own Rotating 3D Farm Emblem */}
      <section
        id="support"
        className="scroll-mt-20 border-b border-forest/10 bg-[#f8f5ee] py-16 sm:py-24"
        aria-labelledby="alt-support-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                  {t("nav.support")}
                </p>
                <h2
                  id="alt-support-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-forest sm:text-4xl"
                >
                  {t("pillars.title")}
                </h2>
              </div>
              <Link
                to="/alternative01/how-we-work"
                className="inline-flex items-center gap-1.5 rounded-full border border-forest/20 bg-white px-4 py-2 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
              >
                {t("nav.howWeWork")}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((card, idx) => (
              <li key={card.titleKey}>
                <Reveal delayMs={idx * 90} className="h-full">
                  <div
                    className={`relative flex h-full flex-col overflow-hidden rounded-3xl border border-forest/12 bg-gradient-to-b ${card.accent} bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-sm font-bold text-cream shadow-sm">
                        {card.num}
                      </span>
                      <div className="-mr-2 -mt-2 h-24 w-24 shrink-0">
                        <FarmScene3D kind={card.model} className="h-24 w-24" speed={0.85} />
                      </div>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-forest">
                      {t(card.titleKey)}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-earth/90">
                      {t(card.bodyKey)}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. Region & Map — with ambient 3D market-globe behind left text */}
      <section
        id="region"
        className="relative scroll-mt-20 overflow-hidden border-b border-forest/10 bg-white py-16 sm:py-24"
        aria-labelledby="alt-region-heading"
      >
        <div className="pointer-events-none absolute -left-16 bottom-4 hidden opacity-30 lg:block">
          <FarmScene3D kind="market-globe" ambient className="h-64 w-64" speed={0.6} />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                  {t("nav.region")}
                </p>
                <h2
                  id="alt-region-heading"
                  className="mt-2 text-2xl font-bold tracking-tight text-forest sm:text-4xl"
                >
                  {t("region.title")}
                </h2>
                <div className="mt-6 space-y-4 text-lg leading-relaxed text-earth/95">
                  <p>{t("region.p1")}</p>
                  <p>{t("region.p2")}</p>
                </div>
                <div className="mt-6 flex items-center gap-4 rounded-2xl border border-forest/12 bg-[#f8f5ee] p-3.5">
                  <FarmScene3D kind="market-globe" className="h-24 w-28 shrink-0" speed={0.8} />
                  <div className="text-xs leading-relaxed text-earth/85">
                    <p className="font-bold text-forest">
                      {isMr ? "भांब · राळेगाव → मुंबई" : "Bhamb · Ralegaon → Mumbai"}
                    </p>
                    <p className="mt-0.5 text-earth/75">
                      {isMr ? "यवतमाळ, विदर्भ · 20.41° N, 78.52° E" : "Yavatmal, Vidarbha · 20.41° N, 78.52° E"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7">
                <div className="overflow-hidden rounded-3xl border border-forest/15 bg-cream p-2 shadow-md">
                  <iframe
                    title={t("region.mapTitle")}
                    src="https://www.google.com/maps?q=Vidarbha%20Maharashtra&output=embed"
                    className="aspect-[16/10] w-full rounded-2xl"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. Contact — with rotating 3D cooperative harvest emblem in the background */}
      <section
        id="contact"
        className="relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#f8f5ee] to-[#efe7d8] py-16 sm:py-24"
        aria-labelledby="alt-contact-heading"
      >
        <div className="pointer-events-none absolute -right-12 top-6 hidden opacity-45 lg:block">
          <FarmScene3D kind="harvest-basket" ambient className="h-60 w-60" speed={0.75} />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <div className="rounded-3xl border border-forest/12 bg-white/90 p-7 shadow-sm backdrop-blur-md sm:p-12">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                    {t("contactPage.badge")}
                  </p>
                  <h2
                    id="alt-contact-heading"
                    className="mt-2 text-2xl font-bold tracking-tight text-forest sm:text-4xl"
                  >
                    {t("contact.title")}
                  </h2>
                  <p className="mt-3 text-xl font-semibold text-forest">
                    {t("contact.personName")}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-earth/90 sm:text-lg">
                    {t("contact.intro")}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                  <a
                    href={`mailto:${email}`}
                    className="group flex flex-col justify-between rounded-2xl border border-forest/15 bg-[#f8f5ee] p-5 transition hover:-translate-y-0.5 hover:border-forest hover:bg-white hover:shadow-md"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-ginger">
                      {t("contact.emailLabel")}
                    </span>
                    <span className="mt-3 break-all text-base font-bold text-forest group-hover:underline">
                      {email}
                    </span>
                  </a>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between rounded-2xl border border-forest/15 bg-forest p-5 text-cream transition hover:-translate-y-0.5 hover:bg-forest-dark hover:shadow-md"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-cream/75">
                      {t("contact.whatsappLabel")}
                    </span>
                    <div className="mt-3">
                      <span className="block text-base font-bold text-white">
                        {phoneDisplay}
                      </span>
                      <span className="mt-1 block text-xs text-cream/80">
                        {t("contact.phoneNote")}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#f7c873] group-hover:underline">
                        {t("contact.whatsappCta")} →
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
