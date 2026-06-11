import React from "react";
import { PageTransition } from "../components/PageTransition";
import { FAQAccordion } from "../components/FAQAccordion";
import { faqsData, hotelInfo } from "../data/hotelData";
import { MessageSquare, PhoneCall } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./FAQ.css";

export const FAQ: React.FC = () => {
  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Frequently Asked Questions"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Outside-2048x1152.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Help & FAQ" }
        ]}
      />

      {/* 2. DYNAMIC ACCORDION WRAPPER */}
      <section className="faq-questions-section">
        <div className="faq-container">
          <FAQAccordion faqs={faqsData} />
        </div>
      </section>

      {/* 3. CONVERSIONS DIRECT ASSIST SUPPORT */}
      <section className="faq-support-panel">
        <div className="faq-container">
          <div className="support-dual-grid">
            {/* Left assist card */}
            <div className="support-card">
              <div className="support-icon-circle"><PhoneCall size={24} /></div>
              <h3>Speak with Concierge</h3>
              <p>Prefer voice over text? Call our reception desk directly for instant booking quotes or services checks.</p>
              <div className="support-tels">
                <a href={`tel:${hotelInfo.phoneNumbers[0]}`}>{hotelInfo.phoneNumbers[0]}</a>
                <span className="sep-line">|</span>
                <a href={`tel:${hotelInfo.phoneNumbers[1]}`}>{hotelInfo.phoneNumbers[1]}</a>
              </div>
            </div>

            {/* Right assist card */}
            <div className="support-card green-support">
              <div className="support-icon-circle"><MessageSquare size={24} /></div>
              <h3>Direct WhatsApp Chat</h3>
              <p>Connect with our host team in seconds. Ideal for early mornings bookings or late adjustments coordinate.</p>
              <a href={hotelInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="support-wa-link">
                💬 Message Jumbo Palace Desk
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
