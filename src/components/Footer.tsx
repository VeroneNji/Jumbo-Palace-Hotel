import React from "react";
import { Link } from "react-router-dom";
import { hotelInfo } from "../data/hotelData";
import { Phone, Mail, MapPin, Clock, Facebook, MessageSquare, Shield } from "lucide-react";
import "./Footer.css";

export const Footer: React.FC = () => {
  return (
    <footer className="hotel-footer">
      {/* 1. Large Hotel Name background watermark (opacity 0.04) */}
      <div className="footer-watermark">
        JUMBO PALACE HOTEL
      </div>

      <div className="footer-container">
        {/* Column 1: Logo & About Block */}
        <div className="footer-column brand-column">
          <div className="footer-logo">
            <img
              src="https://jumbopalace.com/wp-content/uploads/2025/08/cropped-logo-100x100.png"
              alt="Jumbo Palace Hotel Brand Symbol"
              className="footer-logo-img"
            />
            <div className="footer-logo-meta">
              <span className="footer-brand-title">Jumbo Palace</span>
              <span className="footer-brand-tagline">Excellence in Practice</span>
            </div>
          </div>
          <p className="footer-brand-desc">
            For over four decades, Jumbo Palace Hotel has remained one of the most trusted and legendary accommodations in Limbe, catering warm hospitality and executive comfort since 1984.
          </p>
          <div className="about-address">
            <MapPin size={18} className="footer-col-icon" />
            <span>{hotelInfo.address}</span>
          </div>
        </div>

        {/* Column 2: Quick Navigation Links */}
        <div className="footer-column links-column">
          <h4 className="footer-heading">Explore Info</h4>
          <ul className="footer-nav-list">
            <li><Link to="/">Home Dashboard</Link></li>
            <li><Link to="/rooms">Suites & Rooms</Link></li>
            <li><Link to="/services">Services & Amenities</Link></li>
            <li><Link to="/about">About Our Legacy</Link></li>
            <li><Link to="/gallery">Visual Portfolio</Link></li>
            <li><Link to="/reviews">Guest Testimonials</Link></li>
            <li><Link to="/faq">Help & FAQ</Link></li>
            <li><Link to="/contact">Reach Out Form</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Channels */}
        <div className="footer-column contact-column">
          <h4 className="footer-heading">Connect Now</h4>
          <ul className="footer-contact-list">
            <li>
              <Phone size={16} className="footer-col-icon-sm" />
              <div>
                <a href={`tel:${hotelInfo.phoneNumbers[0]}`}>{hotelInfo.phoneNumbers[0]}</a>
                <br />
                <a href={`tel:${hotelInfo.phoneNumbers[1]}`}>{hotelInfo.phoneNumbers[1]}</a>
              </div>
            </li>
            <li className="email-row">
              <Mail size={16} className="footer-col-icon-sm" />
              <a href={`mailto:${hotelInfo.email}`}>{hotelInfo.email}</a>
            </li>
            <li className="location-row">
              <MapPin size={16} className="footer-col-icon-sm" />
              <span>Adamu Street, New Town, Limbe</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Operational Hours */}
        <div className="footer-column hours-column">
          <h4 className="footer-heading">Our Services Schedule</h4>
          <ul className="hours-spec-list">
            <li>
              <span className="spec-label">Reception:</span>
              <span className="spec-val">Open 24/7 Hours</span>
            </li>
            <li>
              <span className="spec-label">Restaurant:</span>
              <span className="spec-val">7:00 AM – 10:00 PM</span>
            </li>
            <li>
              <span className="spec-label">Snack Bar:</span>
              <span className="spec-val">10:00 AM – Midnight</span>
            </li>
          </ul>
          <div className="license-tag flex items-center gap-2 mt-4 text-[#D4A853]">
            <Shield size={16} />
            <span>Pioneering Cameroonian Hospitality</span>
          </div>
        </div>
      </div>

      {/* 2. Bottom Divider Line in Gold */}
      <div className="footer-gold-divider-line"></div>

      {/* 3. Footer Bottom Block */}
      <div className="footer-bottom-bar">
        <div className="bottom-bar-content">
          <p className="copyright-line">
            © {new Date().getFullYear()} Jumbo Palace Hotel. Excellence in Practice. All Rights Reserved.
          </p>
          
          {/* Social Icons Right as Styled Circular Buttons */}
          <div className="footer-circular-socials">
            <a
              href={hotelInfo.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-social-circle"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href={hotelInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-social-circle"
              aria-label="WhatsApp"
            >
              <MessageSquare size={18} />
            </a>
            <a
              href={`mailto:${hotelInfo.email}`}
              className="meta-social-circle"
              aria-label="Email support"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
