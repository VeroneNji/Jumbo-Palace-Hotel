import type { Localized } from "../types";

export interface RouteMeta {
  title: Localized;
  description: Localized;
}

// Per-route page titles and descriptions, used by the runtime (client-side
// navigation) and by the build-time prerender script.
export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: {
      en: "Jumbo Palace Hotel | Rooms in Limbe, Cameroon",
      fr: "Jumbo Palace Hotel | Chambres à Limbe, Cameroun",
    },
    description: {
      en: "Jumbo Palace Hotel on Adamu Street, New Town, Limbe. Comfortable rooms, a restaurant and a snack bar. Book by phone or WhatsApp.",
      fr: "Jumbo Palace Hotel, Adamu Street, New Town, Limbe. Des chambres confortables, un restaurant et un snack-bar. Réservez par téléphone ou WhatsApp.",
    },
  },
  "/rooms": {
    title: {
      en: "Rooms & Rates | Jumbo Palace Hotel, Limbe",
      fr: "Chambres et tarifs | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Two room types at Jumbo Palace Hotel in Limbe: the Executive Suite and the Club Room, both with en-suite hot and cold water.",
      fr: "Deux types de chambres au Jumbo Palace Hotel à Limbe : la Suite Exécutive et la Chambre Club, avec eau chaude et froide.",
    },
  },
  "/services": {
    title: {
      en: "Facilities | Jumbo Palace Hotel, Limbe",
      fr: "Équipements | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Restaurant, snack bar, parking, standby generator and a staffed front desk at Jumbo Palace Hotel in Limbe, Cameroon.",
      fr: "Restaurant, snack-bar, parking, groupe électrogène et réception au Jumbo Palace Hotel à Limbe, au Cameroun.",
    },
  },
  "/gallery": {
    title: {
      en: "Photos | Jumbo Palace Hotel, Limbe",
      fr: "Photos | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Real photos of Jumbo Palace Hotel in Limbe: the building, guest rooms, bathrooms and the snack bar.",
      fr: "De vraies photos du Jumbo Palace Hotel à Limbe : le bâtiment, les chambres, les salles de bain et le snack-bar.",
    },
  },
  "/about": {
    title: {
      en: "About | Jumbo Palace Hotel, Limbe",
      fr: "À propos | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Jumbo Palace Hotel is on Adamu Street, New Town, Limbe, in Cameroon's South West Region. Contact us by phone or WhatsApp.",
      fr: "Le Jumbo Palace Hotel se trouve à Adamu Street, New Town, Limbe, dans la région du Sud-Ouest du Cameroun. Contactez-nous par téléphone ou WhatsApp.",
    },
  },
  "/reviews": {
    title: {
      en: "Reviews | Jumbo Palace Hotel, Limbe",
      fr: "Avis | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Jumbo Palace Hotel does not publish reviews on this site. Read guest reviews on our public Google listing.",
      fr: "Le Jumbo Palace Hotel ne publie pas d'avis sur ce site. Lisez les avis des clients sur notre fiche Google publique.",
    },
  },
  "/faq": {
    title: {
      en: "Questions | Jumbo Palace Hotel, Limbe",
      fr: "Questions | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Answers to common questions about booking, payment, directions and staying at Jumbo Palace Hotel in Limbe.",
      fr: "Réponses aux questions courantes sur la réservation, le paiement, l'itinéraire et votre séjour au Jumbo Palace Hotel à Limbe.",
    },
  },
  "/contact": {
    title: {
      en: "Contact & Directions | Jumbo Palace Hotel, Limbe",
      fr: "Contact et itinéraire | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Call, message on WhatsApp or send a request to Jumbo Palace Hotel, Adamu Street, New Town, Limbe, Cameroon.",
      fr: "Appelez, écrivez sur WhatsApp ou envoyez une demande au Jumbo Palace Hotel, Adamu Street, New Town, Limbe, Cameroun.",
    },
  },
  "/privacy": {
    title: {
      en: "Privacy Notice | Jumbo Palace Hotel",
      fr: "Confidentialité | Jumbo Palace Hotel",
    },
    description: {
      en: "How the Jumbo Palace Hotel website handles your information.",
      fr: "Comment le site du Jumbo Palace Hotel traite vos informations.",
    },
  },
  "/404": {
    title: {
      en: "Page not found | Jumbo Palace Hotel",
      fr: "Page introuvable | Jumbo Palace Hotel",
    },
    description: {
      en: "The page you were looking for is not here.",
      fr: "La page que vous cherchez n'est pas ici.",
    },
  },
};

/** Paths that are prerendered to static HTML at build time. */
export const PRERENDER_PATHS = [
  "/",
  "/rooms",
  "/services",
  "/gallery",
  "/about",
  "/reviews",
  "/faq",
  "/contact",
  "/privacy",
];
