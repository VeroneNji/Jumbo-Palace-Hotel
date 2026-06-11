import React, { useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import "./Lightbox.css";

interface LightboxProps {
  isOpen: boolean;
  images: Array<{ url: string; caption?: string }>;
  currentIndex: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  images,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) => {
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Background lock scroll
    document.body.style.overflow = "hidden";

    // Keyboard controls
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onPrev, onNext, onClose]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  // Swipe support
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
      onNext();
    } else if (offset < -50) {
      onPrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  return (
    <div className="lightbox-overlay" onClick={onClose}>
      <button className="lb-btn lb-close-btn" onClick={onClose} aria-label="Close Lightbox">
        <X size={28} />
      </button>

      {images.length > 1 && (
        <>
          <button
            className="lb-btn lb-arrow-btn lb-prev-btn"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous Lightbox Image"
          >
            <ChevronLeft size={36} />
          </button>

          <button
            className="lb-btn lb-arrow-btn lb-next-btn"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next Lightbox Image"
          >
            <ChevronRight size={36} />
          </button>
        </>
      )}

      <div
        className="lightbox-content-wrapper"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="lightbox-image-container">
          <img
            src={currentImage.url}
            alt={currentImage.caption || `Lightbox portfolio view ${currentIndex + 1}`}
            className="lightbox-main-img"
          />
        </div>

        <div className="lightbox-meta-footer">
          {currentImage.caption && <p className="lightbox-caption">{currentImage.caption}</p>}
          <div className="lightbox-counter">
            Image {currentIndex + 1} of {images.length}
          </div>
        </div>
      </div>
    </div>
  );
};
