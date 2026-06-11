import React from "react";
import { PageTransition } from "../components/PageTransition";
import { RoomCarousel } from "../components/RoomCarousel";
import { useBooking } from "../context/BookingContext";
import { roomsData, hotelInfo } from "../data/hotelData";
import { Coffee, Shield, Check, Star } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./Rooms.css";

export const Rooms: React.FC = () => {
  const { openBookingModal } = useBooking();

  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Suites & Rooms"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Rest-Room-7-1024x576.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Our Suites" }
        ]}
      />

      {/* 2. DIRECT VALUE PLEDGE */}
      <section className="rooms-value-pledge">
        <div className="rooms-container">
          <div className="pledge-bar">
            <div className="pledge-unit">
              <span className="pledge-icon">⭐</span>
              <p>Best price guaranteed when booking directly on our desk.</p>
            </div>
            <div className="pledge-unit">
              <span className="pledge-icon">⚡</span>
              <p>Power active 24/7 with our automatic Backup standby generator.</p>
            </div>
            <div className="pledge-unit">
              <span className="pledge-icon">🔒</span>
              <p>Safe gated spacious parking fully watched by expert wardens.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COOP LISTINGS WITH EMBEDDED CAROUSEL */}
      <section className="rooms-list-section">
        <div className="rooms-container">
          <div className="rooms-stack">
            {roomsData.map((room) => (
              <div key={room.id} className="room-mega-card">
                {/* Visual Image carousel side left */}
                <div className="room-visual-half">
                  <RoomCarousel images={room.images} title={room.title} />
                </div>

                {/* Narrative details side right */}
                <div className="room-meta-half">
                  <div className="room-meta-header">
                    <span className="room-tag-cat">{room.type}</span>
                    <h2 className="room-heading-title">{room.title}</h2>
                    <div className="room-gold-ribbon">
                      XAF {room.price.toLocaleString()} <span className="p-night">/ Night</span>
                    </div>
                  </div>

                  <p className="room-narrative-desc">{room.description}</p>

                  <div className="room-amenity-checklist">
                    <h4 className="checklist-banner">Included Amenities & Services</h4>
                    <div className="checklist-grid">
                      {room.features.map((feat, index) => (
                        <div key={index} className="checklist-item">
                          <Check size={14} className="check-mark-icon" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="room-meta-actions">
                    <button className="book-room-btn" onClick={() => openBookingModal(room.id)}>
                      Reserve This Suite
                    </button>
                    <a
                      href={`${hotelInfo.whatsappUrl}&text=Hello%20Jumbo%20Palace%20Hotel,%20I%20would%20like%20to%20enquire%20about%20the%20${encodeURIComponent(room.title)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="room-whatsapp-cta"
                    >
                      Enquire via WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOSPITALITY PLEDGES */}
      <section className="rooms-hotel-policies">
        <div className="rooms-container">
          <div className="policies-grid">
            <div className="policy-box">
              <h3>Check-In Guidelines</h3>
              <p>Our standard check-in is starting at 12:00 PM, and checkout is scheduled for 12:00 PM. Late checkouts or early checking adjustments can be safely accommodated by alerting our front reception desk.</p>
            </div>
            <div className="policy-box">
              <h3>Extra Beds & Children</h3>
              <p>Kids staying under 10 stay absolutely free with existing setups. Extra foldout beds can be pre-arranged for minor surcharges inside our wide Executive Suites category.</p>
            </div>
            <div className="policy-box">
              <h3>Secure Reservation Guarantee</h3>
              <p>All online requests are preliminary processed. To secure physical assignments, our concierge reps will connect with you via call or WhatsApp message to confirm the dates.</p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
