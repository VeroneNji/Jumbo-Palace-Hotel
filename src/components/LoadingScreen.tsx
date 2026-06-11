import React, { useState, useEffect } from "react";
import "./LoadingScreen.css";

export const LoadingScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem("hasVisitedJumboPalace_2026");
    if (!hasVisited) {
      setShouldRender(true);
      setIsVisible(true);

      const timer = setTimeout(() => {
        setIsVisible(false); // starts fade out
        sessionStorage.setItem("hasVisitedJumboPalace_2026", "true");

        const unmountTimer = setTimeout(() => {
          setShouldRender(false);
        }, 600); // match transition timing

        return () => clearTimeout(unmountTimer);
      }, 1500);

      return () => clearTimeout(timer);
    }
  }, []);

  if (!shouldRender) return null;

  return (
    <div className={`loading-overlay ${isVisible ? "visible" : "fade-out"}`}>
      <div className="loader-brand-content">
        <div className="loader-logo-container">
          <img
            src="https://jumbopalace.com/wp-content/uploads/2025/08/cropped-logo-100x100.png"
            alt="Jumbo Palace Hotel Seal"
            className="loader-logo"
          />
        </div>
        <h2 className="loader-brand-name">Jumbo Palace Hotel</h2>
        <div className="loader-champagne-line">
          <div className="line-fill"></div>
        </div>
        <p className="loader-brand-tagline">Excellence in Practice</p>
      </div>
    </div>
  );
};
