export type Locale = "en" | "fr";

/** A string available in both site languages. */
export interface Localized {
  en: string;
  fr: string;
}

export interface Room {
  id: string;
  name: Localized;
  description: Localized;
  capacity: Localized;
  /** Nightly rate in XAF. */
  price: number;
  features: Localized[];
  mainImage: string;
  images: string[];
}

export interface Service {
  id: string;
  /** lucide-react icon name */
  icon: string;
  title: Localized;
  description: Localized;
  image: string;
  /** Opening hours, shown when provided. */
  hours?: Localized;
}

export interface GalleryItem {
  url: string;
  category: "rooms" | "exterior" | "snack-bar";
  caption: Localized;
  /** object-position hint so the same photo can be framed differently. */
  position?: string;
}

export interface FaqItem {
  id: string;
  question: Localized;
  answer: Localized;
}
