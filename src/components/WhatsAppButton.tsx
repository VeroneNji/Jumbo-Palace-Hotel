import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { hotelInfo } from "../data/hotelData";
import "./WhatsAppButton.css";

export const WhatsAppButton: React.FC = () => {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    // Pulse animation every 10 seconds
    const interval = setInterval(() => {
      setPulse(true);
      const timer = setTimeout(() => setPulse(false), 2000);
      return () => clearTimeout(timer);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`whatsapp-float-container ${pulse ? "pulse-active" : ""}`}>
      <span className="wa-tooltip">Chat with us</span>
      <a
        href={hotelInfo.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-link"
        aria-label="Direct WhatsApp Chat"
      >
        <div className="wa-burgundy-ring">
          <div className="wa-green-core">
            <MessageCircle size={26} className="wa-svg" />
          </div>
        </div>
      </a>
    </div>
  );
};
