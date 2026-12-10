import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";
import { AltHeader } from "./components/AltHeader";
import { BreadcrumbBar } from "./components/BreadcrumbBar";
import { AltFooter } from "./components/AltFooter";
import { AltHome } from "./pages/AltHome";
import { AltStory } from "./pages/AltStory";
import { AltHowWeWork } from "./pages/AltHowWeWork";
import { AltContact } from "./pages/AltContact";
import { AltNotFound } from "./pages/AltNotFound";

export default function Alternative01App() {
  const { t } = useLanguage();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen bg-[#f8f5ee] text-earth">
      <a
        href="#alt-main"
        className="absolute left-[-9999px] z-[100] rounded-md bg-forest px-4 py-2 text-cream focus:left-4 focus:top-4 focus:outline-none"
      >
        {t("a11y.skipToMain")}
      </a>
      <AltHeader />
      <BreadcrumbBar />
      <main id="alt-main">
        <Routes>
          <Route index element={<AltHome />} />
          <Route path="story" element={<AltStory />} />
          <Route path="how-we-work" element={<AltHowWeWork />} />
          <Route path="timeline" element={<AltStory />} />
          <Route path="impact" element={<AltStory />} />
          <Route path="contact" element={<AltContact />} />
          <Route path="*" element={<AltNotFound />} />
        </Routes>
      </main>
      <AltFooter />
    </div>
  );
}
