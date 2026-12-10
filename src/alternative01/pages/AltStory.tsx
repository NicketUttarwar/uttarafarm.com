import { Link } from "react-router-dom";
import { useLanguage } from "../../contexts/LanguageContext";
import { assetUrl } from "../../lib/assets";
import { Reveal } from "../components/Reveal";
import { FarmScene3D, type FarmModelKind } from "../components/three/FarmScene3D";

const brandMilestones = [
  {
    src: assetUrl("naturell.jpeg"),
    altKey: "aboutPage.brands.naturell.alt" as const,
    titleKey: "aboutPage.brands.naturell.title" as const,
    bodyKey: "aboutPage.brands.naturell.body" as const,
  },
  {
    src: assetUrl("ritebite-maxprotein.webp"),
    altKey: "aboutPage.brands.maxProtein.alt" as const,
    titleKey: "aboutPage.brands.maxProtein.title" as const,
    bodyKey: "aboutPage.brands.maxProtein.body" as const,
  },
  {
    src: assetUrl("ZYDUSWELL.NS_BIG-a4dd0276.png"),
    altKey: "aboutPage.brands.zydus.alt" as const,
    titleKey: "aboutPage.brands.zydus.title" as const,
    bodyKey: "aboutPage.brands.zydus.body" as const,
  },
] as const;

type StoryChapter = {
  id: string;
  step: string;
  titleKey: string;
  paragraphs: readonly string[];
  model: FarmModelKind;
  captionEn: string;
  captionMr: string;
};

const storySections: readonly StoryChapter[] = [
  {
    id: "roots",
    step: "01",
    titleKey: "aboutPage.sections.roots.title",
    paragraphs: [
      "aboutPage.sections.roots.p1",
      "aboutPage.sections.roots.p2",
      "aboutPage.sections.roots.p3",
    ],
    model: "sun-terraces",
    captionEn: "Family farm in Bhamb",
    captionMr: "भांबमधील कुटुंबीय शेत",
  },
  {
    id: "education",
    step: "02",
    titleKey: "aboutPage.sections.education.title",
    paragraphs: [
      "aboutPage.sections.education.p1",
      "aboutPage.sections.education.p2",
      "aboutPage.sections.education.p3",
    ],
    model: "vintage-computer",
    captionEn: "1983–84 Fortran & punch cards",
    captionMr: "१९८३–८४ फॉर्ट्रान व पंच कार्ड्स",
  },
  {
    id: "america",
    step: "03",
    titleKey: "aboutPage.sections.america.title",
    paragraphs: [
      "aboutPage.sections.america.p1",
      "aboutPage.sections.america.p2",
    ],
    model: "india-usa-map",
    captionEn: "India & USA · 1989–1999",
    captionMr: "भारत व अमेरिका · १९८९–१९९९",
  },
  {
    id: "return",
    step: "04",
    titleKey: "aboutPage.sections.return.title",
    paragraphs: [
      "aboutPage.sections.return.p1",
      "aboutPage.sections.return.p2",
    ],
    model: "protein-bar",
    captionEn: "Stevia & Max Protein Choco Delight",
    captionMr: "स्टेव्हिया व मॅक्स प्रोटीन चोको डिलाईट",
  },
];

const afterBrandsSections: readonly StoryChapter[] = [
  {
    id: "uttara",
    step: "05",
    titleKey: "aboutPage.sections.uttara.title",
    paragraphs: [
      "aboutPage.sections.uttara.p1",
      "aboutPage.sections.uttara.p2",
      "aboutPage.sections.uttara.p3",
      "aboutPage.sections.uttara.p4",
    ],
    model: "rhizome",
    captionEn: "High-value turmeric & ginger in Vidarbha",
    captionMr: "विदर्भात हळद आणि आलं",
  },
  {
    id: "circle",
    step: "06",
    titleKey: "aboutPage.sections.circle.title",
    paragraphs: ["aboutPage.sections.circle.p1"],
    model: "harvest-basket",
    captionEn: "Back home to Bhamb",
    captionMr: "पुन्हा भांबकडे",
  },
];

function ChapterCard({
  section,
  badgeClass,
  isMr,
  t,
}: {
  section: StoryChapter;
  badgeClass: string;
  isMr: boolean;
  t: (key: string) => string;
}) {
  return (
    <Reveal>
      <section
        aria-labelledby={`alt-${section.id}-heading`}
        className="relative sm:pl-16"
      >
        <span
          className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-2xl text-xs font-bold shadow-sm sm:absolute sm:left-0 sm:top-6 sm:mb-0 ${badgeClass}`}
          aria-hidden="true"
        >
          {section.step}
        </span>
        <div className="rounded-3xl border border-forest/10 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          <div className="grid gap-6 md:grid-cols-12 md:items-start">
            <div className="md:col-span-8">
              <h2
                id={`alt-${section.id}-heading`}
                className="text-2xl font-bold tracking-tight text-forest sm:text-3xl"
              >
                {t(section.titleKey)}
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-earth/95 sm:text-lg">
                {section.paragraphs.map((key) => (
                  <p key={key}>{t(key)}</p>
                ))}
              </div>
            </div>
            <div className="md:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-forest/10 bg-gradient-to-br from-[#fdfaf3] to-[#f1eadc] p-2">
                <FarmScene3D kind={section.model} className="h-44 w-full" speed={0.85} />
                <p className="pb-1 text-center text-[11px] font-semibold text-earth/75">
                  {isMr ? section.captionMr : section.captionEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

export function AltStory() {
  const { locale, t } = useLanguage();
  const isMr = locale === "mr";

  return (
    <article className="bg-[#f8f5ee]">
      {/* Hero Header with Story Trio (1983 Computer + Max Protein Bar + Turmeric Rhizome) */}
      <header className="relative overflow-hidden border-b border-forest/10 bg-gradient-to-b from-[#f8f5ee] to-[#efe7d8]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center rounded-full border border-ginger/25 bg-white/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ginger">
              {t("aboutPage.badge")}
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-forest sm:text-5xl">
              {t("aboutPage.title")}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-earth/95 sm:text-xl">
              {t("aboutPage.lead")}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-forest/10 bg-white/75 p-3 shadow-sm backdrop-blur-md">
              <FarmScene3D kind="story-journey" className="h-56 w-full sm:h-64" speed={0.85} />
              <p className="mt-1 text-center text-xs font-semibold text-forest/80">
                {isMr
                  ? "संगणक · मॅक्स प्रोटीन · उत्तरा फार्म (भांब)"
                  : "Computers · Max Protein · Uttara Farm (Bhamb)"}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* First 4 Chapters — Each paired directly with its contextual 3D object */}
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="relative space-y-10 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-forest/15 sm:before:block">
          {storySections.map((section) => (
            <ChapterCard
              key={section.id}
              section={section}
              badgeClass="bg-forest text-cream"
              isMr={isMr}
              t={t}
            />
          ))}
        </div>
      </div>

      {/* Brand Milestones Showcase — with 3D Choco Delight Protein Bar accent */}
      <section
        className="relative overflow-hidden border-y border-forest/10 bg-white py-16 sm:py-20"
        aria-labelledby="alt-brands-heading"
      >
        <div className="pointer-events-none absolute -right-8 top-4 hidden opacity-65 lg:block">
          <FarmScene3D kind="protein-bar" ambient className="h-52 w-52" speed={0.7} />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2
              id="alt-brands-heading"
              className="text-2xl font-bold tracking-tight text-forest sm:text-4xl"
            >
              {t("aboutPage.brands.title")}
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-earth/90">
              {t("aboutPage.brands.intro")}
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {brandMilestones.map((item, idx) => (
              <li key={item.src}>
                <Reveal delayMs={idx * 90} className="h-full">
                  <div className="flex h-full flex-col rounded-3xl border border-forest/12 bg-[#f8f5ee] p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
                      <img
                        src={item.src}
                        alt={t(item.altKey)}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <h3 className="mt-5 text-xl font-bold text-forest">
                      {t(item.titleKey)}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-earth/90">
                      {t(item.bodyKey)}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final 2 Chapters */}
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="relative space-y-10 before:absolute before:bottom-4 before:left-5 before:top-4 before:hidden before:w-px before:bg-forest/15 sm:before:block">
          {afterBrandsSections.map((section) => (
            <ChapterCard
              key={section.id}
              section={section}
              badgeClass="bg-ginger text-white"
              isMr={isMr}
              t={t}
            />
          ))}
        </div>

        <div className="mt-12">
          <Link
            to="/alternative01"
            className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-5 py-2.5 text-sm font-semibold text-forest shadow-sm transition hover:border-forest hover:bg-forest hover:text-cream"
          >
            ← {t("aboutPage.backHome")}
          </Link>
        </div>
      </div>
    </article>
  );
}
