import { Room, Service, GalleryItem, FaqItem, Localized } from "../types";

// ---------------------------------------------------------------------------
// Confirmed facts only.
// ---------------------------------------------------------------------------
export const hotel = {
  name: "Jumbo Palace Hotel",
  street: "Adamu Street, New Town",
  city: "Limbe",
  region: "South West Region",
  country: "Cameroon",
  addressFull: "Adamu Street, New Town, Limbe, South West Region, Cameroon",
};

// ---------------------------------------------------------------------------
// UNCONFIRMED - shown on the preview branch only (see PREVIEW_SHOW_UNCONFIRMED).
// Give these to the owner to confirm before merging to main.
// ---------------------------------------------------------------------------

/** Nightly rates in XAF. */
export const roomsData: Room[] = [
  {
    id: "executive-suite",
    name: { en: "Executive Suite", fr: "Suite Exécutive" },
    description: {
      en: "A larger room with air conditioning, a private balcony and an en-suite bathroom with hot and cold water. Suits longer stays and business trips.",
      fr: "Une chambre plus grande avec climatisation, balcon privé et salle de bain privée avec eau chaude et froide. Idéale pour les longs séjours et les voyages d'affaires.",
    },
    capacity: { en: "Sleeps 2", fr: "2 personnes" },
    price: 25000,
    features: [
      { en: "Air conditioning", fr: "Climatisation" },
      { en: "En-suite bathroom, hot & cold water", fr: "Salle de bain privée, eau chaude et froide" },
      { en: "Private balcony", fr: "Balcon privé" },
      { en: "Flat-screen TV", fr: "Télévision à écran plat" },
      { en: "Mini-fridge", fr: "Mini-réfrigérateur" },
      { en: "Wi-Fi", fr: "Wi-Fi" },
    ],
    mainImage: "/images/IMG-20240822-WA0056-7.webp",
    images: [
      "/images/IMG-20240822-WA0056-7.webp",
      "/images/IMG-20240822-WA0058-7.webp",
      "/images/IMG-20240822-WA0057-7.webp",
    ],
  },
  {
    id: "club-room",
    name: { en: "Club Room", fr: "Chambre Club" },
    description: {
      en: "A comfortable, good-value room with a fan, an en-suite bathroom with hot and cold water, and a colour television.",
      fr: "Une chambre confortable et abordable avec ventilateur, salle de bain privée avec eau chaude et froide, et télévision couleur.",
    },
    capacity: { en: "Sleeps 2", fr: "2 personnes" },
    price: 15000,
    features: [
      { en: "Standing fan", fr: "Ventilateur" },
      { en: "En-suite bathroom, hot & cold water", fr: "Salle de bain privée, eau chaude et froide" },
      { en: "Colour TV", fr: "Télévision couleur" },
      { en: "Wi-Fi", fr: "Wi-Fi" },
    ],
    mainImage: "/images/IMG-20240822-WA0056-5.webp",
    images: [
      "/images/IMG-20240822-WA0056-5.webp",
      "/images/IMG-20240822-WA0058-7.webp",
    ],
  },
];

/** Facilities. Opening hours are unconfirmed. */
export const servicesData: Service[] = [
  {
    id: "restaurant",
    icon: "Utensils",
    title: { en: "Restaurant", fr: "Restaurant" },
    description: {
      en: "Local and continental dishes served indoors, a short walk from the rooms.",
      fr: "Plats locaux et continentaux servis à l'intérieur, à quelques pas des chambres.",
    },
    hours: { en: "Open 7:00 – 22:00", fr: "Ouvert de 7h00 à 22h00" },
    image: "/images/IMG-20240822-WA0069-1.webp",
  },
  {
    id: "snack-bar",
    icon: "Coffee",
    title: { en: "Snack bar", fr: "Snack-bar" },
    description: {
      en: "A relaxed bar for drinks and small bites in the evening.",
      fr: "Un bar détendu pour boire un verre et grignoter le soir.",
    },
    hours: { en: "Open 10:00 – 00:00", fr: "Ouvert de 10h00 à minuit" },
    image: "/images/IMG-20240822-WA0072.webp",
  },
  {
    id: "parking",
    icon: "Car",
    title: { en: "Parking", fr: "Parking" },
    description: {
      en: "Parking on the hotel grounds, a short distance from the entrance.",
      fr: "Stationnement dans l'enceinte de l'hôtel, à quelques mètres de l'entrée.",
    },
    image: "/images/IMG-20240822-WA0061-1.webp",
  },
  {
    id: "generator",
    icon: "Zap",
    title: { en: "Standby generator", fr: "Groupe électrogène" },
    description: {
      en: "A standby generator keeps the lights and fans on during power cuts.",
      fr: "Un groupe électrogène de secours maintient l'éclairage et les ventilateurs pendant les coupures.",
    },
    image: "/images/IMG-20240822-WA0067.webp",
  },
  {
    id: "front-desk",
    icon: "ConciergeBell",
    title: { en: "Front desk", fr: "Réception" },
    description: {
      en: "A staffed front desk to help with check-in, luggage and questions about Limbe.",
      fr: "Une réception ouverte pour l'enregistrement, les bagages et vos questions sur Limbe.",
    },
    hours: { en: "Staffed 24/7", fr: "Ouvert 24h/24" },
    image: "/images/IMG-20240822-WA0059-7.webp",
  },
];

/** Check-in / check-out. Unconfirmed. */
export const policies: { checkIn: Localized; checkOut: Localized } = {
  checkIn: { en: "Check-in from 12:00", fr: "Arrivée à partir de 12h00" },
  checkOut: { en: "Check-out by 12:00", fr: "Départ avant 12h00" },
};

/** Photo captions. Every image below is a real photo of the hotel. */
export const galleryData: GalleryItem[] = [
  {
    url: "/images/IMG-20240822-WA0067.webp",
    category: "exterior",
    caption: { en: "The hotel building", fr: "Le bâtiment de l'hôtel" },
  },
  {
    url: "/images/IMG-20240822-WA0061-1.webp",
    category: "exterior",
    caption: { en: "Frontage and parking", fr: "Façade et parking" },
  },
  {
    url: "/images/IMG-20240822-WA0056-7.webp",
    category: "rooms",
    caption: { en: "Guest room bed", fr: "Lit de chambre" },
  },
  {
    url: "/images/IMG-20240822-WA0057-7.webp",
    category: "rooms",
    caption: { en: "Wardrobe and fan", fr: "Armoire et ventilateur" },
  },
  {
    url: "/images/IMG-20240822-WA0058-7.webp",
    category: "rooms",
    caption: { en: "Guest bathroom", fr: "Salle de bain" },
  },
  {
    url: "/images/IMG-20240822-WA0059-7.webp",
    category: "rooms",
    caption: { en: "Study desk", fr: "Bureau" },
  },
  {
    url: "/images/IMG-20240822-WA0069-1.webp",
    category: "snack-bar",
    caption: { en: "Snack bar seating", fr: "Espace snack-bar" },
  },
  {
    url: "/images/IMG-20240822-WA0072.webp",
    category: "snack-bar",
    caption: { en: "Snack bar drinks", fr: "Boissons du snack-bar" },
  },
];

export const faqsData: FaqItem[] = [
  {
    id: "faq-booking",
    question: { en: "How do I book a room?", fr: "Comment réserver une chambre ?" },
    answer: {
      en: "Send a booking request from this site, or call or message the front desk on WhatsApp. We reply to confirm availability and the rate.",
      fr: "Envoyez une demande de réservation depuis ce site, ou appelez la réception ou écrivez sur WhatsApp. Nous répondons pour confirmer la disponibilité et le tarif.",
    },
  },
  {
    id: "faq-location",
    question: { en: "Where are you?", fr: "Où êtes-vous situés ?" },
    answer: {
      en: "On Adamu Street, New Town, Limbe, in Cameroon's South West Region.",
      fr: "À Adamu Street, New Town, Limbe, dans la région du Sud-Ouest du Cameroun.",
    },
  },
  {
    id: "faq-payment",
    question: { en: "How do I pay?", fr: "Comment payer ?" },
    answer: {
      en: "Payment is arranged with the front desk. Call or message us to confirm the options available.",
      fr: "Le paiement se fait avec la réception. Appelez-nous ou écrivez-nous pour confirmer les options disponibles.",
    },
  },
  {
    id: "faq-accessibility",
    question: { en: "Can I reach you at night?", fr: "Peut-on vous joindre la nuit ?" },
    answer: {
      en: "Yes. Call or send a WhatsApp message any time and we will get back to you.",
      fr: "Oui. Appelez-nous ou envoyez un message WhatsApp à tout moment et nous vous répondrons.",
    },
  },
];
