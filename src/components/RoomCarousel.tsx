import React, { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./RoomCarousel.css";

interface RoomCarouselProps {
  images: string[];
  title: string;
}

export const RoomCarousel: React.FC<RoomCarouselProps> = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const length = images.length;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent card clicks
    setCurrentIndex((prev) => (prev === 0 ? length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation(); // prevent card clicks
    setCurrentIndex((prev) => (prev === length - 1 ? 0 : prev + 1));
  };

  // Swiping controls
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const offset = touchStartX.current - touchEndX.current;

    if (offset > 50) {
      setCurrentIndex((prev) => (prev === length - 1 ? 0 : prev + 1));
    } else if (offset < -50) {
      setCurrentIndex((prev) => (prev === 0 ? length - 1 : prev - 1));
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div
      className="carousel-container"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="carousel-slide-inner">
        <img
          src={images[currentIndex]}
          alt={`${title} interior view ${currentIndex + 1}`}
          loading="lazy"
          className="carousel-frame-image"
        />
        <div className="carousel-dark-rim"></div>
      </div>

      <div className="carousel-index-counter">
        <span>{currentIndex + 1} / {length}</span>
      </div>

      {length > 1 && (
        <React.Fragment>
          {/* Arrow sliders */}
          <button className="carousel-arrow left" onClick={handlePrev} aria-label="Previous room photo">
            <ChevronLeft size={16} />
          </button>
          <button className="carousel-arrow right" onClick={handleNext} aria-label="Next room photo">
            <ChevronRight size={16} />
          </button>

          {/* Dots */}
          <div className="carousel-indicator-dots">
            {images.map((_, idx) => (
              <button
                key={idx}
                className={`carousel-indicator-dot ${idx === currentIndex ? "active" : ""}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentIndex(idx);
                }}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </React.Fragment>
      )}
    </div>
  );
};
