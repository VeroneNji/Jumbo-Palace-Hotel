import type { Localized } from "../types";
import { PREVIEW_SHOW_UNCONFIRMED } from "./site";

export interface RouteMeta {
  title: Localized;
  description: Localized;
}

// Sentences about facilities and room features that the owner has not confirmed
// yet. They are appended to the page description only while the preview flag is
// on, so a build with the flag off never mentions them.
function withPreview(base: Localized, extra: Localized): Localized {
  if (!PREVIEW_SHOW_UNCONFIRMED) return base;
  return { en: `${base.en} ${extra.en}`, fr: `${base.fr} ${extra.fr}` };
}

// Per-route page titles and descriptions, used by the runtime (client-side
// navigation) and by the build-time prerender script.
export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    title: {
      en: "Jumbo Palace Hotel | Rooms in Limbe, Cameroon",
      fr: "Jumbo Palace Hotel | Chambres à Limbe, Cameroun",
    },
    description: withPreview(
      {
        en: "Jumbo Palace Hotel on Adamu Street, New Town, Limbe, Cameroon. Book by phone or WhatsApp.",
        fr: "Jumbo Palace Hotel, Adamu Street, New Town, Limbe, Cameroun. Réservez par téléphone ou WhatsApp.",
      },
      {
        en: "Comfortable rooms, a restaurant and a snack bar.",
        fr: "Des chambres confortables, un restaurant et un snack-bar.",
      }
    ),
  },
  "/rooms": {
    title: {
      en: "Rooms & Rates | Jumbo Palace Hotel, Limbe",
      fr: "Chambres et tarifs | Jumbo Palace Hotel, Limbe",
    },
    description: withPreview(
      {
        en: "Rooms at Jumbo Palace Hotel in Limbe, Cameroon. Send a request and we will confirm availability with you.",
        fr: "Chambres au Jumbo Palace Hotel à Limbe, au Cameroun. Envoyez une demande et nous confirmerons la disponibilité.",
      },
      {
        en: "The Executive Suite and the Club Room, both with an en-suite bathroom with hot and cold water.",
        fr: "La Suite Exécutive et la Chambre Club, avec salle de bain privée avec eau chaude et froide.",
      }
    ),
  },
  "/services": {
    title: {
      en: "Facilities | Jumbo Palace Hotel, Limbe",
      fr: "Équipements | Jumbo Palace Hotel, Limbe",
    },
    description: withPreview(
      {
        en: "Facilities at Jumbo Palace Hotel in Limbe, Cameroon. Call or message us and we will tell you what is available.",
        fr: "Équipements du Jumbo Palace Hotel à Limbe, au Cameroun. Appelez-nous ou écrivez-nous pour connaître ce qui est disponible.",
      },
      {
        en: "Restaurant, snack bar, parking, standby generator and a staffed front desk.",
        fr: "Restaurant, snack-bar, parking, groupe électrogène et réception.",
      }
    ),
  },
  "/gallery": {
    title: {
      en: "Photos | Jumbo Palace Hotel, Limbe",
      fr: "Photos | Jumbo Palace Hotel, Limbe",
    },
    description: withPreview(
      {
        en: "Real photos of Jumbo Palace Hotel in Limbe, Cameroon: the building and the guest rooms.",
        fr: "De vraies photos du Jumbo Palace Hotel à Limbe, au Cameroun : le bâtiment et les chambres.",
      },
      {
        en: "Also the bathrooms and the snack bar.",
        fr: "Ainsi que les salles de bain et le snack-bar.",
      }
    ),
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
