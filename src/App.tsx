import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { SeoHead } from "./components/SeoHead";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { useLanguage } from "./contexts/LanguageContext";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { HowWeWork } from "./pages/HowWeWork";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

const Alternative01App = lazy(() => import("./alternative01/Alternative01App"));

function ClassicLayout() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="absolute left-[-9999px] z-[100] rounded-md bg-forest px-4 py-2 text-cream focus:left-4 focus:top-4 focus:outline-none"
      >
        {t("a11y.skipToMain")}
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story" element={<About />} />
          <Route path="/how-we-work" element={<HowWeWork />} />
          <Route path="/timeline" element={<About />} />
          <Route path="/impact" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <SeoHead />
      <Routes>
        <Route
          path="/alternative01/*"
          element={
            <Suspense
              fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#f8f5ee] text-sm font-medium text-forest">
                  Loading...
                </div>
              }
            >
              <Alternative01App />
            </Suspense>
          }
        />
        <Route path="/*" element={<ClassicLayout />} />
      </Routes>
    </>
  );
}

export default App;
