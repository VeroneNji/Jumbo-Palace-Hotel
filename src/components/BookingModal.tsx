import React, { useState, useEffect } from "react";
import { X, Calendar, User, Phone, Mail, FileText, Send } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { roomsData } from "../data/hotelData";
import "./BookingModal.css";

export const BookingModal: React.FC = () => {
  const { isModalOpen, selectedRoomId, closeBookingModal } = useBooking();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [roomType, setRoomType] = useState("executive-suite");
  const [guests, setGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState("");

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  // Get Today's date String for min check-in values (e.g. 2026-06-11)
  const todayStr = (() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  })();

  // Synchronize pre-selected room from context trigger clicks
  useEffect(() => {
    if (selectedRoomId) {
      setRoomType(selectedRoomId);
    }
  }, [selectedRoomId, isModalOpen]);

  // Escape key close action listener
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBookingModal();
    };
    if (isModalOpen) {
      window.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden"; // disable background scrolls
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isModalOpen, closeBookingModal]);

  if (!isModalOpen) return null;

  // Find active room pricing info
  const activeRoom = roomsData.find((r) => r.id === roomType) || roomsData[0];

  // Night calculation logic
  const calculatedNights = (() => {
    if (!checkIn || !checkOut) return 0;
    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    if (outDate <= inDate) return 0;
    const diffTime = outDate.getTime() - inDate.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  })();

  const estimatedTotal = calculatedNights * activeRoom.price;

  // Validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!fullName.trim()) errors.fullName = "Full Name is required";
    if (!phone.trim()) errors.phone = "Phone number is required";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) errors.email = "Valid email is required";
    if (!checkIn) errors.checkIn = "Check-in date is required";
    if (!checkOut) errors.checkOut = "Check-out date is required";

    if (checkIn && checkOut) {
      const inDate = new Date(checkIn);
      const outDate = new Date(checkOut);
      if (outDate <= inDate) {
        errors.checkOut = "Checkout must be at least 1 day after check-in";
      }
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Build WhatsApp booking text message
  const whatsappBookingMessage = (() => {
    return `Hello Jumbo Palace Hotel, I would like to request a booking from your website!

*--- BOOKING DETAILS ---*
*Name:* ${fullName}
*Phone:* ${phone}
*Email:* ${email}
*Room Category:* ${activeRoom.type} (XAF ${activeRoom.price.toLocaleString()}/night)
*Guests:* ${guests} Person(s)
*Check-In Date:* ${checkIn}
*Check-Out Date:* ${checkOut}
*Nights of Stay:* ${calculatedNights}
*Estimated Cost:* XAF ${estimatedTotal.toLocaleString()}

*Special Requests:*
${specialRequests || "None provided"}

Please confirm availability. Thank you!`;
  })();

  const encodedWhatsAppMessage = encodeURIComponent(whatsappBookingMessage);
  const whatsappHref = `https://api.whatsapp.com/send?phone=237677904939&text=${encodedWhatsAppMessage}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSuccess(true);
    }
  };

  const handleReset = () => {
    setFullName("");
    setPhone("");
    setEmail("");
    setCheckIn("");
    setCheckOut("");
    setSpecialRequests("");
    setGuests(1);
    setFormErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="bk-overlay" onClick={closeBookingModal}>
      <div className="bk-card" onClick={(e) => e.stopPropagation()}>
        <div className="bk-header">
          <div>
            <h2 className="bk-title">Premium Suite Booking</h2>
            <p className="bk-subtitle">Excellence in Practice</p>
          </div>
          <button className="bk-close-btn" onClick={closeBookingModal} aria-label="Close Booking Panel">
            <X size={22} />
          </button>
        </div>

        {isSuccess ? (
          <div className="success-screen-wrapper">
            <div className="success-circle-icon">✓</div>
            <h3 className="success-screen-title">Form Validated!</h3>
            <p className="success-screen-desc">
              Your details are filled out perfectly. To complete your booking, click the button below to **send your request directly to our reception desk via WhatsApp**.
            </p>

            <div className="success-summary-box">
              <div className="summary-field"><span>Room Type:</span> <strong>{activeRoom.type}</strong></div>
              <div className="summary-field"><span>Dates:</span> <strong>{checkIn} to {checkOut}</strong></div>
              <div className="summary-field"><span>Days:</span> <strong>{calculatedNights} Night(s)</strong></div>
              <div className="summary-field"><span>Estimated Cost:</span> <strong>XAF {estimatedTotal.toLocaleString()}</strong></div>
            </div>

            <div className="success-actions-block">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="bk-submit-btn bk-whatsapp-cta-link text-center inline-flex"
              >
                <Send size={18} /> Confirm via direct WhatsApp
              </a>
              <button className="bk-back-btn" onClick={handleReset}>
                Make Another Reservation
              </button>
            </div>
          </div>
        ) : (
          <form className="bk-form" onSubmit={handleSubmit}>
            <div className="bk-scroll-body">
              {/* Form Input fields */}
              <div className="bk-grid">
                <div className="form-item">
                  <label className="bk-label"><User size={14} /> Full Name</label>
                  <input
                    type="text"
                    placeholder="E.g. Dr. Theresa Naji"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`bk-input ${formErrors.fullName ? "error-border" : ""}`}
                  />
                  {formErrors.fullName && <span className="bk-error-txt">{formErrors.fullName}</span>}
                </div>

                <div className="form-item">
                  <label className="bk-label"><Phone size={14} /> Phone Number</label>
                  <input
                    type="tel"
                    placeholder="E.g. +237 677 904 939"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={`bk-input ${formErrors.phone ? "error-border" : ""}`}
                  />
                  {formErrors.phone && <span className="bk-error-txt">{formErrors.phone}</span>}
                </div>
              </div>

              <div className="form-item">
                <label className="bk-label"><Mail size={14} /> Email Address</label>
                <input
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`bk-input ${formErrors.email ? "error-border" : ""}`}
                />
                {formErrors.email && <span className="bk-error-txt">{formErrors.email}</span>}
              </div>

              <div className="bk-grid">
                <div className="form-item">
                  <label className="bk-label"><Calendar size={14} /> Check-In Date</label>
                  <input
                    type="date"
                    min={todayStr}
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className={`bk-input ${formErrors.checkIn ? "error-border" : ""}`}
                  />
                  {formErrors.checkIn && <span className="bk-error-txt">{formErrors.checkIn}</span>}
                </div>

                <div className="form-item">
                  <label className="bk-label"><Calendar size={14} /> Check-Out Date</label>
                  <input
                    type="date"
                    min={checkIn || todayStr}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className={`bk-input ${formErrors.checkOut ? "error-border" : ""}`}
                  />
                  {formErrors.checkOut && <span className="bk-error-txt">{formErrors.checkOut}</span>}
                </div>
              </div>

              <div className="bk-grid">
                <div className="form-item">
                  <label className="bk-label">Room Category</label>
                  <select
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                    className="bk-select"
                  >
                    {roomsData.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.type} (XAF {room.price.toLocaleString()}/night)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-item">
                  <label className="bk-label">Guests Count</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="bk-select"
                  >
                    <option value={1}>1 Guest</option>
                    <option value={2}>2 Guests</option>
                    <option value={3}>3 Guests</option>
                    <option value={4}>4 Guests</option>
                  </select>
                </div>
              </div>

              <div className="form-item">
                <label className="bk-label"><FileText size={14} /> Special Requests (Optional)</label>
                <textarea
                  placeholder="I'd prefer standard non-smoking, early breakfast hour, transportation, or ground floor suite..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="bk-textarea"
                />
              </div>

              {/* Dynamic Cost Summary Panel Display */}
              <div className="bk-summary-display-box">
                <h4 className="bk-sb-title">Estimated Cost Summary</h4>
                <div className="bk-sb-grid">
                  <div className="sb-line"><span>Selected Room:</span> <strong>{activeRoom.type}</strong></div>
                  <div className="sb-line"><span>Guests:</span> <strong>{guests} Guest(s)</strong></div>
                  <div className="sb-line"><span>Check-In:</span> <strong>{checkIn || "Pending selection"}</strong></div>
                  <div className="sb-line"><span>Check-Out:</span> <strong>{checkOut || "Pending selection"}</strong></div>
                  <div className="sb-line"><span>Nights Stay:</span> <strong>{calculatedNights} Night(s)</strong></div>
                  <div className="sb-line highlight-gold">
                    <span>Estimated Total:</span> <strong>XAF {estimatedTotal.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="bk-footer-actions">
              <button type="submit" className="bk-submit-btn">
                Confirm Reservation Summary
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
