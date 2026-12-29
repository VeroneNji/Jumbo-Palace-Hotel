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
      en: "Jumbo Palace Hotel on Adamu Street, New Town, Limbe, Cameroon. 34 rooms, a restaurant, a snack bar and secure parking. Book by phone or WhatsApp.",
      fr: "Jumbo Palace Hotel, Adamu Street, New Town, Limbe, Cameroun. 34 chambres, un restaurant, un snack-bar et un parking sécurisé. Réservez par téléphone ou WhatsApp.",
    },
  },
  "/rooms": {
    title: {
      en: "Rooms & Rates | Jumbo Palace Hotel, Limbe",
      fr: "Chambres et tarifs | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "The Executive Suite and the Club Room at Jumbo Palace Hotel, Limbe, Cameroon. 34 rooms in total, each with an en-suite bathroom with hot and cold water.",
      fr: "La Suite Exécutive et la Chambre Club du Jumbo Palace Hotel, à Limbe, au Cameroun. 34 chambres au total, chacune avec salle de bain privée avec eau chaude et froide.",
    },
  },
  "/services": {
    title: {
      en: "Facilities | Jumbo Palace Hotel, Limbe",
      fr: "Équipements | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Restaurant, snack bar, secure parking, standby generator and a 24/7 front desk at Jumbo Palace Hotel, Limbe, Cameroon.",
      fr: "Restaurant, snack-bar, parking sécurisé, groupe électrogène et réception 24h/24 au Jumbo Palace Hotel, à Limbe, au Cameroun.",
    },
  },
  "/gallery": {
    title: {
      en: "Photos | Jumbo Palace Hotel, Limbe",
      fr: "Photos | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Real photos of Jumbo Palace Hotel in Limbe, Cameroon: the building, the guest rooms, the bathrooms and the snack bar.",
      fr: "De vraies photos du Jumbo Palace Hotel à Limbe, au Cameroun : le bâtiment, les chambres, les salles de bain et le snack-bar.",
    },
  },
  "/about": {
    title: {
      en: "About | Jumbo Palace Hotel, Limbe",
      fr: "À propos | Jumbo Palace Hotel, Limbe",
    },
    description: {
      en: "Jumbo Palace Hotel has welcomed guests to Limbe, Cameroon, since 1984. Read our history, milestones and values.",
      fr: "Le Jumbo Palace Hotel accueille ses clients à Limbe, au Cameroun, depuis 1984. Découvrez notre histoire, nos étapes et nos valeurs.",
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
