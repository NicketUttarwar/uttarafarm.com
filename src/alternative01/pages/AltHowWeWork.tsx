import { useState } from "react";
import layoutRaw from "../../how-we-work/layout.json";
import copyEn from "../../how-we-work/copy.en.json";
import copyMr from "../../how-we-work/copy.mr.json";
import {
  CircularProcessDiagram,
  type CircularProcessCopy,
  type LayoutSpec,
} from "../../how-we-work/CircularProcessDiagram";
import { useLanguage } from "../../contexts/LanguageContext";
import { HowWeWorkOrbit3D } from "../components/three/HowWeWorkOrbit3D";
import { FarmScene3D } from "../components/three/FarmScene3D";
import { Reveal } from "../components/Reveal";

const layout = {
  ...layoutRaw,
  center: layoutRaw.center as [number, number],
} as LayoutSpec;

export function AltHowWeWork() {
  const { locale } = useLanguage();
  const copy = locale === "mr" ? copyMr : copyEn;
  const [activeStep, setActiveStep] = useState(0);
  const [showClassicDiagram, setShowClassicDiagram] = useState(false);

  const diagramCopy: CircularProcessCopy = {
    centerLine1: copy.centerLine1,
    centerLine2: copy.centerLine2,
    entryLabel: copy.entryLabel,
    loopLine1: copy.loopLine1,
    loopLine2: copy.loopLine2,
    steps: copy.steps,
  };

  const currentStep = copy.steps[activeStep] ?? copy.steps[0];

  return (
    <article className="relative overflow-hidden bg-[#f8f5ee] py-12 sm:py-16">
      {/* Subtle bottom left & right ambient 3D accents */}
      <div className="pointer-events-none absolute -left-14 bottom-10 hidden opacity-35 xl:block">
        <FarmScene3D kind="sprout" ambient className="h-56 w-56" speed={0.65} />
      </div>
      <div className="pointer-events-none absolute -right-14 bottom-12 hidden opacity-35 xl:block">
        <FarmScene3D kind="market-globe" ambient className="h-56 w-56" speed={0.6} />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <header className="grid gap-6 rounded-3xl border border-forest/10 bg-white/90 p-7 shadow-sm backdrop-blur-md sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full border border-ginger/25 bg-[#f8f5ee] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-ginger">
                {copy.badge}
              </span>
              <h1 className="mt-4 text-3xl font-bold tracking-tight text-forest sm:text-5xl">
                {copy.title}
              </h1>
              <p className="mt-4 max-w-3xl text-lg leading-relaxed text-earth/90">
                {copy.lead}
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-2xl border border-forest/10 bg-gradient-to-br from-[#f8f5ee] to-[#e6efe8]">
                <FarmScene3D kind="field-craft" className="h-44 w-full sm:h-48" speed={0.85} />
              </div>
            </div>
          </header>
        </Reveal>

        {/* Interactive 3D Operating Cycle */}
        <Reveal delayMs={80}>
          <section className="mt-8 rounded-3xl border border-forest/12 bg-white p-5 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-ginger">
                  {copy.entryLabel}
                </p>
                <p className="mt-1 text-sm font-medium text-earth/80">
                  {copy.loopLine1} · {copy.loopLine2}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowClassicDiagram((prev) => !prev)}
                className="cursor-pointer rounded-full border border-forest/20 bg-[#f8f5ee] px-4 py-1.5 text-xs font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
              >
                {showClassicDiagram
                  ? locale === "mr"
                    ? "3D चक्र पहा"
                    : "View 3D Cycle"
                  : locale === "mr"
                    ? "2D आकृती पहा"
                    : "View 2D Diagram"}
              </button>
            </div>

            {showClassicDiagram ? (
              <div className="mt-6 overflow-visible rounded-2xl bg-cream/40 p-2 sm:p-5">
                <CircularProcessDiagram layout={layout} copy={diagramCopy} />
              </div>
            ) : (
              <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="relative overflow-hidden rounded-2xl border border-forest/10 bg-gradient-to-br from-[#f8f5ee] via-[#f1ece0] to-[#e6efe8] lg:col-span-7">
                  <HowWeWorkOrbit3D activeStep={activeStep} onSelectStep={setActiveStep} />
                  <div className="border-t border-forest/10 bg-white/85 px-5 py-4 backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ginger">
                      {copy.centerLine1} {copy.centerLine2}
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-forest">
                      {currentStep.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-earth/90">
                      {currentStep.detail}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 lg:col-span-5">
                  {copy.steps.map((step, index) => {
                    const isSelected = index === activeStep;
                    return (
                      <button
                        key={step.title}
                        type="button"
                        onClick={() => setActiveStep(index)}
                        className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition duration-200 ${
                          isSelected
                            ? "border-forest bg-forest text-cream shadow-md"
                            : "border-forest/12 bg-[#f8f5ee]/70 text-earth hover:border-forest/40 hover:bg-white"
                        }`}
                      >
                        <div className="text-sm font-bold">{step.title}</div>
                        <p
                          className={`mt-1 text-sm leading-relaxed ${
                            isSelected ? "text-cream/90" : "text-earth/85"
                          }`}
                        >
                          {step.detail}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <p className="mt-6 text-sm leading-relaxed text-earth/80">
              {copy.footnote}
            </p>
          </section>
        </Reveal>
      </div>
    </article>
  );
}
