import React from "react";
import { PageTransition } from "../components/PageTransition";
import { servicesData, hotelInfo } from "../data/hotelData";
import { useBooking } from "../context/BookingContext";
import { Utensils, Zap, ShieldAlert, Coffee, DoorOpen, Bell } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./Services.css";

export const Services: React.FC = () => {
  const { openBookingModal } = useBooking();

  // Helper to map icon names to actual Lucide react elements
  const renderIcon = (name: string) => {
    switch (name) {
      case "Utensils":
        return <Utensils size={36} />;
      case "Zap":
        return <Zap size={36} />;
      case "ShieldCheck":
        return <ShieldAlert size={36} />;
      case "GlassWater":
        return <Coffee size={36} />;
      case "ConciergeBell":
        return <Bell size={36} />;
      default:
        return <DoorOpen size={36} />;
    }
  };

  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Services & Facilities"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Snack-Bar-5-1024x576.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Hotel Services" }
        ]}
      />

      {/* 2. SERVICES COLLABORATION CARDS BLOCK LIST */}
      <section className="srv-catalog-section">
        <div className="srv-container">
          <div className="srv-blocks-stack">
            {servicesData.map((srv, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={srv.id} className={`srv-row-card ${isEven ? "" : "reverse-row"}`}>
                  {/* Photo showcase side */}
                  <div className="srv-img-block">
                    <img src={srv.image} alt={srv.title} className="srv-photo" loading="lazy" />
                    <div className="srv-decor-glow"></div>
                  </div>

                  {/* Fact text side */}
                  <div className="srv-info-block">
                    <div className="srv-title-icon-row">
                      <div className="srv-icon-badge">{renderIcon(srv.icon)}</div>
                      <h2 className="srv-block-title">{srv.title}</h2>
                    </div>
                    <div className="decor-dash"></div>
                    <p className="srv-block-desc">{srv.description}</p>

                    <div className="srv-specs-mini">
                      {srv.id === "srv-restaurant" && (
                        <ul>
                          <li>🍳 Fresh Cameroonian breakfast served daily</li>
                          <li>🐟 Traditional Limbe roasted fish with plantains</li>
                          <li>🕰 Operational Hours: 7:00 AM – 10:00 PM</li>
                        </ul>
                      )}
                      {srv.id === "srv-generator" && (
                        <ul>
                          <li>⚡ Automatic changeover triggers under 15 seconds</li>
                          <li>❄️ Handles all bedrooms Air Conditioning loads</li>
                          <li>🔧 Active routine maintenance scheduling</li>
                        </ul>
                      )}
                      {srv.id === "srv-parking" && (
                        <ul>
                          <li>🚗 Gated perimeter walls surrounding entire block</li>
                          <li>👁 Constant monitoring by our desk and wardens</li>
                          <li>🛡 Absolutely free of charge for booked guests</li>
                        </ul>
                      )}
                      {srv.id === "srv-bar" && (
                        <ul>
                          <li>🍺 Local draft beer selections available</li>
                          <li>☕ Gourmet espresso coffee grinding station</li>
                          <li>🕰 Hour cycle: 10:00 AM – Midnight</li>
                        </ul>
                      )}
                      {srv.id === "srv-reception" && (
                        <ul>
                          <li>🔑 Flexible key handling and fast check-in checkout</li>
                          <li>🚕 Booking local harbor guides and taxis</li>
                          <li>💼 Luggage storing assistance and lockers</li>
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ADDITIONAL AMENITIES PREVIEW - BOTANIC GARDEN ACCESS & BEACH */}
      <section className="additional-perks-section">
        <div className="srv-container">
          <div className="text-center">
            <span className="srv-hero-eyebrow">Natural Excursions</span>
            <h2 className="srv-perks-heading">Local Excursions & beach Access</h2>
            <p className="srv-perks-desc">
              Jumbo Palace Hotel sits in the absolute geographical epicenter of South West Cameroonian beauty. Here is what is right next to our block:
            </p>
          </div>

          <div className="perks-grid">
            <div className="perk-card">
              <div className="perk-image-wrapper">
                <img src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Entrance-and-Parking-Area-1-300x169.jpg" alt="Victoria Botanic Gardens Canopy Paths" loading="lazy" />
              </div>
              <div className="perk-body">
                <h3>Botanic Garden Access</h3>
                <p>
                  Explore the 134-year old Victoria Botanic Gardens just minutes away. Guided treks through giant palm forests, rare herbs collections, birding canyons, and the flowing Limbe River.
                </p>
              </div>
            </div>

            <div className="perk-card">
              <div className="perk-image-wrapper">
                <img src="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Snack-Bar-5-300x169.jpg" alt="Limbe Beach coastlines grilles" loading="lazy" />
              </div>
              <div className="perk-body">
                <h3>Coastal Beach Pathways</h3>
                <p>
                  Sip drinks on volcanic dark sand beaches. Experience local Limbe ocean breezes and dine on spicy beachfront seafood grills directly caught by historical fishing canoes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOSPITALITY PLEDGES CTA BANNER */}
      <section className="srv-cta-banner">
        <div className="srv-container">
          <div className="srv-cta-card">
            <h2>Experience Complete Executive Comfort</h2>
            <p>From standby electricity to spicy Cameroonian grills, we pre-arrange every logistics detail for you.</p>
            <div className="srv-cta-actions">
              <button className="gold-act-btn" onClick={() => openBookingModal()}>
                Reserve Your Suite Today
              </button>
              <a href={hotelInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" className="wa-act-btn">
                Ask Services Enquiries
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
