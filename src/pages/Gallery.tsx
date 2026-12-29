import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { GalleryLightbox } from "../components/GalleryLightbox";
import { galleryData } from "../config/hotel";

type FilterId = "all" | "rooms" | "exterior" | "snack-bar";

const PHOTOS = galleryData;

const FILTERS: FilterId[] = ["all", "rooms", "exterior", "snack-bar"];

export function Gallery() {
  const { t, pick } = useLanguage();
  const [filter, setFilter] = useState<FilterId>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = filter === "all" ? PHOTOS : PHOTOS.filter((photo) => photo.category === filter);

  return (
    <>
      <PageHead title={t.gallery.title} intro={t.gallery.intro} />

      <section className="section">
        <div className="container">
          <div className="filters">
            {FILTERS.map((id) => (
              <button
                key={id}
                type="button"
                className="filter-btn"
                aria-pressed={filter === id}
                onClick={() => {
                  setFilter(id);
                  setOpenIndex(null);
                }}
              >
                {t.gallery[id]}
              </button>
            ))}
          </div>

          <div className="gallery-grid">
            {items.map((photo, index) => (
              <button
                key={photo.url + index}
                type="button"
                className="gallery-item"
                onClick={() => setOpenIndex(index)}
              >
                <img src={photo.url} alt={pick(photo.caption)} loading="lazy" decoding="async" />
                <span className="gallery-item__caption">{pick(photo.caption)}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {openIndex !== null && (
        <GalleryLightbox
          items={items}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onIndexChange={setOpenIndex}
        />
      )}
    </>
  );
}
