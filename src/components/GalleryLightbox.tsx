import { useEffect } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { GalleryItem } from "../types";

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export function GalleryLightbox({ items, index, onClose, onIndexChange }: GalleryLightboxProps) {
  const { t, pick } = useLanguage();
  const item = items[index];

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
      if (event.key === "ArrowRight") onIndexChange((index + 1) % items.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, items.length, onClose, onIndexChange]);

  if (!item) return null;

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={pick(item.caption)} onClick={onClose}>
      <button type="button" className="lb__btn lb__close" onClick={onClose} aria-label={t.gallery.close}>
        <X size={22} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="lb__btn lb__prev"
        onClick={(event) => {
          event.stopPropagation();
          onIndexChange((index - 1 + items.length) % items.length);
        }}
        aria-label={t.gallery.prev}
      >
        <ChevronLeft size={24} aria-hidden="true" />
      </button>
      <button
        type="button"
        className="lb__btn lb__next"
        onClick={(event) => {
          event.stopPropagation();
          onIndexChange((index + 1) % items.length);
        }}
        aria-label={t.gallery.next}
      >
        <ChevronRight size={24} aria-hidden="true" />
      </button>

      <figure style={{ margin: 0 }} onClick={(event) => event.stopPropagation()}>
        <img className="lb__img" src={item.url} alt={pick(item.caption)} />
        <figcaption className="lb__caption">{pick(item.caption)}</figcaption>
      </figure>
    </div>
  );
}
