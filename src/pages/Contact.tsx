import React, { useState } from "react";
import { PageTransition } from "../components/PageTransition";
import { hotelInfo } from "../data/hotelData";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./Contact.css";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    preferredRoom: "executive-suite",
    checkInDate: "",
    message: ""
  });
  const [focusedField, setFocusedField] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate luxury API response dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        preferredRoom: "executive-suite",
        checkInDate: "",
        message: ""
      });

      // Clear toast after 6s
      setTimeout(() => setIsSubmitted(false), 6000);
    }, 1600);
  };

  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Get in Touch"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Reception-Area-1-1024x576.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Connect Coordinates" }
        ]}
      />

      {/* 2. DUAL LAYOUT FORM + COORDS INFO */}
      <section className="con-interface-section">
        <div className="con-container">
          <div className="con-split-grid">
            {/* Left Column: Coordinates */}
            <div className="con-coords-block">
              <span className="section-eyebrow">The Palace Coordinates</span>
              <h2 className="con-block-heading">We Hope To Greet You Soon</h2>
              <div className="decor-line"></div>
              <p className="con-context-text">
                Situated adjacent to the famous Limbe coastal beaches and Victoria Botanic Gardens, our quiet compound on Adamu Street offers seamless accessibility with quiet rest.
              </p>

              <div className="coords-vertical-stack">
                <div className="coord-element">
                  <div className="coord-icon"><MapPin size={20} /></div>
                  <div className="coord-meta">
                    <h4>Gated Compound Address</h4>
                    <p>{hotelInfo.address}</p>
                  </div>
                </div>

                <div className="coord-element">
                  <div className="coord-icon"><Phone size={20} /></div>
                  <div className="coord-meta">
                    <h4>Direct Reservation Line</h4>
                    <div className="con-numbers">
                      {hotelInfo.phoneNumbers.map((num) => (
                        <a key={num} href={`tel:${num}`} className="con-link">{num}</a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="coord-element">
                  <div className="coord-icon"><Mail size={20} /></div>
                  <div className="coord-meta">
                    <h4>Official Mail Inbox</h4>
                    <a href={`mailto:${hotelInfo.email}`} className="con-link">{hotelInfo.email}</a>
                  </div>
                </div>

                <div className="coord-element">
                  <div className="coord-icon"><Clock size={20} /></div>
                  <div className="coord-meta">
                    <h4>Front Desk Availability</h4>
                    <p>{hotelInfo.hours}</p>
                  </div>
                </div>
              </div>

              {/* Decorative Brand Seal */}
              <div className="brand-seal-watermark">
                <p>Est. 1984</p>
                <small>Limbe, Cameroon</small>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="con-form-block animate-fade-in-up">
              <h3>Dispatch an Enquiry</h3>
              <p>Type your parameters below. Our duty concierges review incoming tickets hourly.</p>

              <form onSubmit={handleSubmit} className="con-interactive-form">
                <div className="form-double-row">
                  <div className="form-field-unit floating">
                    <input
                      type="text"
                      required
                      id="firstName"
                      value={formData.firstName}
                      onFocus={() => setFocusedField("firstName")}
                      onBlur={() => setFocusedField("")}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder=" "
                    />
                    <label htmlFor="firstName" className={formData.firstName || focusedField === "firstName" ? "active" : ""}>
                      First Name *
                    </label>
                  </div>

                  <div className="form-field-unit floating">
                    <input
                      type="text"
                      required
                      id="lastName"
                      value={formData.lastName}
                      onFocus={() => setFocusedField("lastName")}
                      onBlur={() => setFocusedField("")}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder=" "
                    />
                    <label htmlFor="lastName" className={formData.lastName || focusedField === "lastName" ? "active" : ""}>
                      Last Name *
                    </label>
                  </div>
                </div>

                <div className="form-double-row">
                  <div className="form-field-unit floating">
                    <input
                      type="email"
                      required
                      id="email"
                      value={formData.email}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField("")}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder=" "
                    />
                    <label htmlFor="email" className={formData.email || focusedField === "email" ? "active" : ""}>
                      Email Address *
                    </label>
                  </div>

                  <div className="form-field-unit floating">
                    <input
                      type="tel"
                      required
                      id="phone"
                      value={formData.phone}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField("")}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder=" "
                    />
                    <label htmlFor="phone" className={formData.phone || focusedField === "phone" ? "active" : ""}>
                      Phone Number *
                    </label>
                  </div>
                </div>

                <div className="form-double-row">
                  <div className="form-field-unit floating">
                    <select
                      id="preferredRoom"
                      value={formData.preferredRoom}
                      onFocus={() => setFocusedField("preferredRoom")}
                      onBlur={() => setFocusedField("")}
                      onChange={(e) => setFormData({ ...formData, preferredRoom: e.target.value })}
                      style={{ paddingRight: "30px" }}
                    >
                      <option value="executive-suite">Executive Suite (XAF 25,000 / Night)</option>
                      <option value="club-room">Club Room (XAF 15,000 / Night)</option>
                      <option value="not-sure">I am not sure / general query</option>
                    </select>
                    <label htmlFor="preferredRoom" className="active">Preferred Suite *</label>
                  </div>

                  <div className="form-field-unit floating">
                    <input
                      type="date"
                      required
                      id="checkInDate"
                      value={formData.checkInDate}
                      onFocus={() => setFocusedField("checkInDate")}
                      onBlur={() => setFocusedField("")}
                      onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                    />
                    <label htmlFor="checkInDate" className="active">Check-In Date *</label>
                  </div>
                </div>

                <div className="form-field-unit floating" style={{ position: "relative" }}>
                  <textarea
                    required
                    id="message"
                    rows={4}
                    maxLength={1000}
                    value={formData.message}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField("")}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder=" "
                  ></textarea>
                  <label htmlFor="message" className={formData.message || focusedField === "message" ? "active" : ""}>
                    Message Enquiry Details *
                  </label>
                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "4px" }}>
                    <span className="live-char-counter" style={{ fontSize: "0.75rem", color: "var(--text-soft)", fontWeight: 500 }}>
                      {formData.message.length} / 1000 characters
                    </span>
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="form-dispatch-btn">
                  {isSubmitting ? (
                    <span className="spinner-holder" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span className="loading-spinner"></span> Dispatching...
                    </span>
                  ) : (
                    <>
                      <Send size={16} /> Dispatch Message
                    </>
                  )}
                </button>
              </form>

              {/* Toast confirmation overlay */}
              {isSubmitted && (
                <div className="success-toast-alert animate-fade-in">
                  <CheckCircle2 size={20} className="toast-green-check" />
                  <div>
                    <h4>Enquiry Dispatched Successfully!</h4>
                    <p>Our receptionist desk will contact you shortly on your provided coordinates.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SCENIC LOCATION GEOGRAPHIC DIRECTIONS MAP DETAILS */}
      <section className="con-map-section">
        <div className="con-container">
          <div className="text-center" style={{ marginBottom: "36px" }}>
            <span className="section-eyebrow">Geographic Plot</span>
            <h2 className="con-block-heading text-center">Finding Jumbo Palace Block</h2>
            <p className="con-context-text text-center" style={{ maxWidth: "600px", margin: "10px auto 0" }}>
              Strategically placed in New Town along Adamu Street for premium tranquility and rapid coordinates transport connections.
            </p>
          </div>

          <div className="scenic-map-grid-card">
            {/* Left Simulated Vector Plot Compass Map */}
            <div className="vector-compass-plot">
              <div className="compass-inner">
                <div className="cardinal-point north">N</div>
                <div className="cardinal-point east">E</div>
                <div className="cardinal-point south">S</div>
                <div className="cardinal-point west">W</div>
                <div className="compass-cross"></div>
                <div className="plot-marker">
                  <MapPin size={24} className="plot-pin" />
                  <div className="pulsing-wave"></div>
                  <span className="plot-lbl">Jumbo Palace</span>
                </div>

                {/* Local Landmarks */}
                <span className="mark-landmark garden"> victoria Botanic Garden (950m)</span>
                <span className="mark-landmark beach">🌊 Atlantic Volcanic Beaches (500m)</span>
                <span className="mark-landmark road">🛣 New Town Main Road</span>
                <span className="mark-landmark harbor">🚢 Limbe Harbor Port</span>
              </div>
            </div>

            {/* Right physical directions guidelines */}
            <div className="coords-directions-guide">
              <h3>Directions Guide</h3>
              <div className="guide-split">
                <div className="guide-unit">
                  <h5>🚘 Arriving by Private Vehicle</h5>
                  <p>From the Limbe Mile 1 round-about, follow the New Town Highway, taking a right turn onto Adamu Street. Jumbo Palace is situated on the second block with gated burgundy compound walls.</p>
                </div>
                <div className="guide-unit">
                  <h5>✈ Arriving from Douala Airport</h5>
                  <p>Jumbo Palace is located approximately 1 hour and 15 minutes away from Douala International Airport. Direct premium private taxis can be pre-booked via our whatsapp concierge desk.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
