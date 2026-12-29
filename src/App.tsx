import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider, useT } from "./i18n/LanguageContext";
import { BookingProvider } from "./context/BookingContext";
import { useSeo } from "./hooks/useSeo";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { MobileBar } from "./components/MobileBar";
import { BookingModal } from "./components/BookingModal";

import { Home } from "./pages/Home";
import { Rooms } from "./pages/Rooms";
import { Services } from "./pages/Services";
import { Gallery } from "./pages/Gallery";
import { About } from "./pages/About";
import { Reviews } from "./pages/Reviews";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";
import { Privacy } from "./pages/Privacy";
import { NotFound } from "./pages/NotFound";

/** Reset the scroll position when the route changes. */
function ScrollToTop(): null {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SkipLink() {
  const t = useT();
  return (
    <a className="skip-link" href="#main">
      {t.nav.skip}
    </a>
  );
}

function Shell() {
  useSeo();

  return (
    <>
      <SkipLink />
      <ScrollToTop />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileBar />
      <BookingModal />
    </>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <Shell />
      </BookingProvider>
    </LanguageProvider>
  );
}
