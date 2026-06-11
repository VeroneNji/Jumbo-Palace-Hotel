import React, { useState, useEffect, useRef } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useBooking } from "../context/BookingContext";
import { Menu, X, Phone } from "lucide-react";
import { hotelInfo } from "../data/hotelData";
import "./Navbar.css";

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const { openBookingModal } = useBooking();
  const menuRef = useRef<HTMLDivElement>(null);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      // Background shift logic
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Scroll progress tracking
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      } else {
        setScrollProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Click outside menu listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isOpen && menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Nav dynamic classes
  const navClass = `navbar ${isScrolled || !isHome ? "navbar-solid" : "navbar-transparent"}`;

  return (
    <>
      {/* Dynamic indicator bar showing real page scroll progress */}
      <div className="scroll-progress-indicator" style={{ width: `${scrollProgress}%` }}></div>

      {/* Upper Brand Info Strip */}
      <div className="nav-top-strip">
        <div className="strip-container">
          <div className="hours-block">
            <a href={`tel:${hotelInfo.phoneNumbers[0]}`} className="strip-link">📞 {hotelInfo.phoneNumbers[0]}</a>
            <span className="strip-dot">•</span>
            <a href="mailto:info@jumbopalace.com" className="strip-link">✉️ {hotelInfo.email}</a>
          </div>
          <div className="socials-block">
            <a href={hotelInfo.facebookUrl} target="_blank" rel="noopener noreferrer" className="strip-link">Facebook Page</a>
            <span className="strip-dot">•</span>
            <button onClick={() => openBookingModal()} className="strip-text-btn">Book Now</button>
          </div>
        </div>
      </div>

      <header className={navClass}>
        <div className="nav-container">
          {/* Logo Brand left */}
          <NavLink to="/" className="nav-logo">
            <div className="logo-img-wrapper">
              <img
                src="https://jumbopalace.com/wp-content/uploads/2025/08/cropped-logo-100x100.png"
                alt="Jumbo Palace Hotel Brand Logo"
                className="logo"
              />
            </div>
            <div className="logo-text-block">
              <span className="hotel-title">JUMBO PALACE</span>
              <span className="hotel-tagline">Excellence in Practice</span>
            </div>
          </NavLink>

          {/* Navigation Links Center */}
          <nav className="desktop-links">
            <NavLink to="/" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Home</NavLink>
            <NavLink to="/rooms" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Rooms</NavLink>
            <NavLink to="/services" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Services</NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>About</NavLink>
            <NavLink to="/gallery" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Gallery</NavLink>
            <NavLink to="/reviews" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Reviews</NavLink>
            <NavLink to="/faq" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>FAQ</NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}>Contact</NavLink>
          </nav>

          {/* CTA Right */}
          <div className="nav-right-block">
            <button className="book-btn" id="nav-book-now-trigger" onClick={() => openBookingModal()}>
              Book Now
            </button>
            <button className="hamburger-btn" onClick={toggleMenu} aria-label="Toggle menu">
              <div className={`hamburger-custom-icon ${isOpen ? "open" : ""}`}>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown Overlay menu */}
        {isOpen && (
          <div className="mobile-dropdown-menu" ref={menuRef}>
            <div className="mobile-links">
              <NavLink to="/" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>Home</NavLink>
              <NavLink to="/rooms" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>Rooms</NavLink>
              <NavLink to="/services" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>Services</NavLink>
              <NavLink to="/about" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>About Us</NavLink>
              <NavLink to="/gallery" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>Gallery</NavLink>
              <NavLink to="/reviews" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>Reviews</NavLink>
              <NavLink to="/faq" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>FAQ</NavLink>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "m-link active" : "m-link")} onClick={() => setIsOpen(false)}>Contact</NavLink>
              <div className="m-cta-holder">
                <button
                  className="book-btn mob-book"
                  onClick={() => {
                    setIsOpen(false);
                    openBookingModal();
                  }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
