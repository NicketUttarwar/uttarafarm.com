import { useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";

type Video = {
  id: string;
  /** maxresdefault is not generated for every upload; fall back to hqdefault. */
  thumb: "maxresdefault" | "hqdefault";
  /** Thumbnail has baked-in black letterbox bars; zoom slightly to hide them. */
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

/**
 * Lightweight YouTube player: shows only the thumbnail until clicked, then
 * swaps in the privacy-enhanced iframe. Keeps the page fast (no YouTube JS
 * loads until a visitor actually wants to watch).
 */
function LiteYouTube({ video, title, large = false }: { video: Video; title: string; large?: boolean }) {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-forest-dark shadow-lg ring-1 ring-black/10">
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
            className={`h-full w-full object-cover transition duration-300 group-hover:brightness-90 ${
              video.letterboxed ? "scale-[1.14] group-hover:scale-[1.16]" : "group-hover:scale-[1.02]"
            }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ginger text-white shadow-xl transition group-hover:scale-110 ${
              large ? "h-20 w-20" : "h-14 w-14"
            }`}
            aria-hidden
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

function VideoGroup({
  titleKey,
  bodyKey,
  items,
}: {
  titleKey: string;
  bodyKey: string;
  items: { video: Video; labelKey: string }[];
}) {
  const { t } = useLanguage();
  return (
    <div className="rounded-2xl border border-earth/10 bg-white p-5 shadow-sm sm:p-6">
      <h3 className="text-xl font-bold text-forest">{t(titleKey)}</h3>
      <p className="mt-2 text-base leading-relaxed text-earth/90">{t(bodyKey)}</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {items.map(({ video, labelKey }) => (
          <figure key={video.id}>
            <LiteYouTube video={video} title={t(labelKey)} />
            <figcaption className="mt-2 text-sm font-semibold text-forest/90">{t(labelKey)}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

export function SectionVideos() {
  const { t } = useLanguage();

  return (
    <section
      id="videos"
      className="scroll-mt-20 border-b border-earth/10 bg-cream py-16 sm:py-20"
      aria-labelledby="videos-heading"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-ginger">
          {t("videos.eyebrow")}
        </p>
        <h2
          id="videos-heading"
          className="text-2xl font-bold tracking-tight text-forest sm:text-3xl"
        >
          {t("videos.title")}
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-earth/95">{t("videos.intro")}</p>

        {/* Featured: the Uttara Farm concept interview */}
        <div className="mt-10 overflow-hidden rounded-2xl bg-forest p-4 shadow-xl sm:p-6">
          <LiteYouTube video={FEATURED} title={t("videos.featured.title")} large />
          <div className="mt-5 sm:mt-6 sm:px-1">
            <span className="inline-block rounded-full bg-ginger px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
              {t("videos.featured.badge")}
            </span>
            <h3 className="mt-3 text-2xl font-bold text-cream sm:text-3xl">
              {t("videos.featured.title")}
            </h3>
            <p className="mt-3 max-w-3xl text-lg leading-relaxed text-cream/85">
              {t("videos.featured.body")}
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8">
          <VideoGroup titleKey="videos.roots.title" bodyKey="videos.roots.body" items={ROOTS} />
          <VideoGroup titleKey="videos.podcast.title" bodyKey="videos.podcast.body" items={PODCAST} />
        </div>
      </div>
    </section>
  );
}
