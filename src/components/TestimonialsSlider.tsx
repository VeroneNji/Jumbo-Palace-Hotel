import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviewsData } from "../data/hotelData";
import "./TestimonialsSlider.css";

export const TestimonialsSlider: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);

  useEffect(() => {
    // Autoplay interval every 6 seconds
    const interval = setInterval(() => {
      handleNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviewsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviewsData.length - 1 ? 0 : prev + 1));
  };

  // Swipe support handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isSwipeLeft = distance > 50;  // next
    const isSwipeRight = distance < -50; // prev

    if (isSwipeLeft) {
      handleNext();
    } else if (isSwipeRight) {
      handlePrev();
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  const currentReview = reviewsData[activeIndex];

  return (
    <div className="slider-outer-wrapper">
      <div
        className="slider-card"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="slider-quote-icon">
          <Quote size={52} />
        </div>

        <div className="slider-rating">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              size={18}
              className={idx < Math.floor(currentReview.rating) ? "star-filled" : "star-empty"}
            />
          ))}
          <span className="rating-num">({currentReview.rating})</span>
        </div>

        <p className="slider-text">"{currentReview.text}"</p>

        <div className="slider-author-meta">
          <div className="author-name">{currentReview.name}</div>
          <div className="author-details">
            <span className="author-country">📍 {currentReview.country}</span>
            <span className="meta-sep">•</span>
            <span className="author-date">{currentReview.date}</span>
            {currentReview.badge && (
              <>
                <span className="meta-sep">•</span>
                <span className="author-badge">{currentReview.badge}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Slide Navigation Triggers Column */}
      <div className="slider-controls">
        <button className="control-btn" onClick={handlePrev} aria-label="Previous check review">
          <ChevronLeft size={20} />
        </button>
        <div className="slider-dots">
          {reviewsData.map((_, idx) => (
            <button
              key={idx}
              className={`dot-btn ${idx === activeIndex ? "active" : ""}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show slide index ${idx + 1}`}
            />
          ))}
        </div>
        <button className="control-btn" onClick={handleNext} aria-label="Next check review">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
