import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { BookingProvider } from "./context/BookingContext";
import { LoadingScreen } from "./components/LoadingScreen";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { BookingModal } from "./components/BookingModal";
import { WhatsAppButton } from "./components/WhatsAppButton";

// Pages
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Rooms } from "./pages/Rooms";
import { Services } from "./pages/Services";
import { Gallery } from "./pages/Gallery";
import { Reviews } from "./pages/Reviews";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";

// Helper component to reset scroll position on view path transitions
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        {/* Scroll action resets page top offsets */}
        <ScrollToTop />

        {/* First time visit elegant splash branding animation */}
        <LoadingScreen />

        {/* Global responsive primary Burgundy navbar */}
        <Navbar />

        {/* Standard route layouts */}
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/services" element={<Services />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback to home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Dynamic Reservation Form overlay modal context-dependent */}
        <BookingModal />

        {/* Float WhatsApp message triggers with Burgundy gold ring glows */}
        <WhatsAppButton />

        {/* Detailed 4column credit footer */}
        <Footer />
      </BookingProvider>
    </BrowserRouter>
  );
}
