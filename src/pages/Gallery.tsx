import React, { useState, useMemo } from "react";
import { PageTransition } from "../components/PageTransition";
import { Lightbox } from "../components/Lightbox";
import { galleryData } from "../data/hotelData";
import { ArrowUpRight } from "lucide-react";
import { CinematicHeader } from "../components/CinematicHeader";
import "./Gallery.css";

export const Gallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [isLbOpen, setIsLbOpen] = useState(false);
  const [lbIndex, setLbIndex] = useState(0);

  const categories = [
    { value: "all", label: "All Photos" },
    { value: "rooms", label: "Executive Rooms" },
    { value: "reception", label: "Reception & Lobby" },
    { value: "snack-bar", label: "Snack Bar & cafe" },
    { value: "exterior", label: "Exterior & Generator" }
  ];

  // Memoized filter calculation
  const filteredImages = useMemo(() => {
    if (activeCategory === "all") return galleryData;
    return galleryData.filter((img) => img.category === activeCategory);
  }, [activeCategory]);

  const handleOpenLightbox = (index: number) => {
    setLbIndex(index);
    setIsLbOpen(true);
  };

  const handlePrev = () => {
    setLbIndex((prev) => (prev === 0 ? filteredImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setLbIndex((prev) => (prev === filteredImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <PageTransition>
      {/* 1. CINEMATIC BANNER */}
      <CinematicHeader
        title="Visual Portfolio"
        backgroundImage="https://jumbopalace.com/wp-content/uploads/2025/08/Jumbo-Palace-Outside-2048x1152.jpg"
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Visual Portfolio" }
        ]}
      />

      {/* 2. CATEGORY FILTERS ROW */}
      <section className="gal-portfolio-section">
        <div className="gal-container">
          <div className="gal-filters-wrap">
            {categories.map((cat) => (
              <button
                key={cat.value}
                className={`gal-filter-btn ${activeCategory === cat.value ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.value)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* 3. MASONRY PORTFOLIO GRID */}
          <div className="gal-grid-frame">
            {filteredImages.map((img, index) => (
              <div
                key={img.url}
                className="gal-grid-card"
                onClick={() => handleOpenLightbox(index)}
              >
                <div className="gal-card-thumbnail">
                  <img
                    src={img.url}
                    alt={img.caption || "Jumbo Palace Hotel Portfolio View"}
                    loading="lazy"
                    className="gal-photo"
                  />
                  <div className="gal-card-overlay">
                    <div className="overlay-plus-btn">
                      <ArrowUpRight size={18} />
                    </div>
                    <div className="overlay-caption-text">
                      <p className="gal-overlay-cat">{img.category}</p>
                      <h4 className="gal-overlay-title">{img.caption}</h4>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. LIGHTBOX ELEMENT INTEGRATION */}
      <Lightbox
        isOpen={isLbOpen}
        images={filteredImages}
        currentIndex={lbIndex}
        onClose={() => setIsLbOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </PageTransition>
  );
};
