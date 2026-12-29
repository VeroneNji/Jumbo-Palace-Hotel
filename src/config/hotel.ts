import { Localized, Room, Service, GalleryItem, FaqItem } from "../types";

// ---------------------------------------------------------------------------
// Confirmed facts, as supplied by the owner.
// ---------------------------------------------------------------------------

export const hotel = {
  name: "Jumbo Palace Hotel",
  tagline: { en: "Excellence in Practice", fr: "L'excellence en pratique" } as Localized,
  foundedYear: 1984,
  poweredBy: "Arreyginal Technologies",
  street: "Adamu Street, New Town",
  city: "Limbe",
  region: "South West Region",
  country: "Cameroon",
  addressFull: "Adamu Street, New Town, Limbe, South West Region, Cameroon",
};

/** The hotel's public numbers, used for the "why guests return" figures. */
export const stats = {
  foundedYear: hotel.foundedYear,
  years: new Date().getFullYear() - hotel.foundedYear,
  rooms: 34,
  clubRooms: 15,
};

/** Nightly rates in XAF. */
export const roomsData: Room[] = [
  {
    id: "executive-suite",
    name: { en: "Executive Suite", fr: "Suite Exécutive" },
    description: {
      en: "Our executive rooms come with modern, comfortable amenities: air conditioning, an en-suite bathroom with hot and cold water, a mini-fridge and a private balcony for a restful stay.",
      fr: "Nos chambres exécutives bénéficient d'équipements modernes et confortables : climatisation, salle de bain privée avec eau chaude et froide, mini-réfrigérateur et balcon privé pour un séjour reposant.",
    },
    capacity: { en: "Sleeps 2", fr: "2 personnes" },
    price: 25000,
    features: [
      { en: "Double bed", fr: "Grand lit" },
      { en: "Air conditioning", fr: "Climatisation" },
      { en: "En-suite bathroom, hot & cold water", fr: "Salle de bain privée, eau chaude et froide" },
      { en: "Flat-screen TV", fr: "Télévision à écran plat" },
      { en: "Mini-fridge", fr: "Mini-réfrigérateur" },
      { en: "Wi-Fi", fr: "Wi-Fi" },
      { en: "Private balcony", fr: "Balcon privé" },
      { en: "Restaurant access", fr: "Accès au restaurant" },
      { en: "Snack bar access", fr: "Accès au snack-bar" },
      { en: "Secure parking", fr: "Parking sécurisé" },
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
      en: "We keep 15 club rooms, each with a comfortable bed, a fan, a colour television and an en-suite bathroom with hot and cold water. Good value in the heart of Limbe.",
      fr: "Nous proposons 15 chambres club, chacune avec un lit confortable, un ventilateur, une télévision couleur et une salle de bain privée avec eau chaude et froide. Un bon rapport qualité-prix au cœur de Limbe.",
    },
    capacity: { en: "Sleeps 2", fr: "2 personnes" },
    price: 15000,
    features: [
      { en: "Comfortable bed", fr: "Lit confortable" },
      { en: "Standing fan", fr: "Ventilateur" },
      { en: "En-suite bathroom, hot & cold water", fr: "Salle de bain privée, eau chaude et froide" },
      { en: "Colour TV", fr: "Télévision couleur" },
      { en: "Wi-Fi", fr: "Wi-Fi" },
      { en: "Restaurant access", fr: "Accès au restaurant" },
      { en: "Snack bar access", fr: "Accès au snack-bar" },
      { en: "Secure parking", fr: "Parking sécurisé" },
    ],
    mainImage: "/images/IMG-20240822-WA0056-5.webp",
    images: [
      "/images/IMG-20240822-WA0056-5.webp",
      "/images/IMG-20240822-WA0058-7.webp",
    ],
  },
];

/** Facilities, with opening hours. */
export const servicesData: Service[] = [
  {
    id: "restaurant",
    icon: "Utensils",
    title: { en: "Restaurant", fr: "Restaurant" },
    description: {
      en: "Our restaurant serves local dishes, fresh Cameroonian sea-food breakfasts and continental cuisine, a short walk from the rooms.",
      fr: "Notre restaurant sert des plats locaux, de petits-déjeuners aux fruits de mer camerounais et une cuisine continentale, à quelques pas des chambres.",
    },
    hours: { en: "Open 7:00 – 22:00", fr: "Ouvert de 7h00 à 22h00" },
    image: "/images/IMG-20240822-WA0069-1.webp",
  },
  {
    id: "snack-bar",
    icon: "Coffee",
    title: { en: "Snack bar", fr: "Snack-bar" },
    description: {
      en: "A relaxed snack bar for drinks, small bites and a quiet evening, with local draft beer, tropical juices and coffee.",
      fr: "Un snack-bar détendu pour boire un verre, grignoter et passer une soirée tranquille, avec bière locale à la pression, jus tropicaux et café.",
    },
    hours: { en: "Open 10:00 – 00:00", fr: "Ouvert de 10h00 à minuit" },
    image: "/images/IMG-20240822-WA0072.webp",
  },
  {
    id: "parking",
    icon: "Car",
    title: { en: "Secure parking", fr: "Parking sécurisé" },
    description: {
      en: "Spacious parking inside our gated compound, watched by on-site security day and night, and free for guests.",
      fr: "Un parking spacieux dans notre enceinte clôturée, surveillé par la sécurité jour et nuit, gratuit pour les clients.",
    },
    image: "/images/IMG-20240822-WA0061-1.webp",
  },
  {
    id: "generator",
    icon: "Zap",
    title: { en: "Standby generator", fr: "Groupe électrogène" },
    description: {
      en: "A heavy-duty standby generator starts within seconds of a power cut, keeping the lights, fans, air conditioning and hot water on.",
      fr: "Un groupe électrogène de secours démarre en quelques secondes après une coupure, maintenant l'éclairage, les ventilateurs, la climatisation et l'eau chaude.",
    },
    image: "/images/IMG-20240822-WA0067.webp",
  },
  {
    id: "front-desk",
    icon: "ConciergeBell",
    title: { en: "Front desk", fr: "Réception" },
    description: {
      en: "Our front desk is staffed around the clock to help with check-in, luggage, taxis and questions about Limbe.",
      fr: "Notre réception est ouverte 24h/24 pour vous aider avec l'enregistrement, les bagages, les taxis et vos questions sur Limbe.",
    },
    hours: { en: "Staffed 24/7", fr: "Ouvert 24h/24" },
    image: "/images/IMG-20240822-WA0059-7.webp",
  },
];

/** Check-in, check-out and extra-bed policy. */
export const policies: {
  checkIn: Localized;
  checkOut: Localized;
  extraBedsHeading: Localized;
  extraBeds: Localized;
} = {
  checkIn: { en: "Check-in from 12:00", fr: "Arrivée à partir de 12h00" },
  checkOut: { en: "Check-out by 12:00", fr: "Départ avant 12h00" },
  extraBedsHeading: { en: "Extra beds & children", fr: "Lits d'appoint et enfants" },
  extraBeds: {
    en: "Children under 10 stay free when sharing existing bedding. Extra beds can be arranged in the Executive Suite; ask the front desk when you book.",
    fr: "Les enfants de moins de 10 ans séjournent gratuitement dans les lits existants. Des lits d'appoint peuvent être installés dans la Suite Exécutive ; demandez à la réception au moment de réserver.",
  },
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
    caption: { en: "The hotel frontage", fr: "La façade de l'hôtel" },
  },
  {
    url: "/images/IMG-20240822-WA0056-7.webp",
    category: "rooms",
    caption: { en: "Executive Suite bed", fr: "Lit de la Suite Exécutive" },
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
    id: "faq-room-types",
    question: {
      en: "What is the difference between the Executive Suite and the Club Room?",
      fr: "Quelle est la différence entre la Suite Exécutive et la Chambre Club ?",
    },
    answer: {
      en: "The Executive Suite is XAF 25,000 a night, with air conditioning, a flat-screen TV, a mini-fridge and a private balcony. The Club Room is XAF 15,000 a night, with a fan, a colour TV and a private bathroom. Both have hot and cold water.",
      fr: "La Suite Exécutive coûte 25 000 XAF par nuit, avec climatisation, télévision à écran plat, mini-réfrigérateur et balcon privé. La Chambre Club coûte 15 000 XAF par nuit, avec ventilateur, télévision couleur et salle de bain privée. Les deux disposent de l'eau chaude et froide.",
    },
  },
  {
    id: "faq-amenities",
    question: { en: "What is included in my stay?", fr: "Qu'est-ce qui est inclus dans mon séjour ?" },
    answer: {
      en: "All rooms include gated parking, standby electricity, Wi-Fi, and access to the restaurant and the snack bar.",
      fr: "Toutes les chambres comprennent le parking dans l'enceinte, l'électricité de secours, le Wi-Fi et l'accès au restaurant et au snack-bar.",
    },
  },
  {
    id: "faq-location",
    question: { en: "Where are you, and what is nearby?", fr: "Où êtes-vous situés, et qu'y a-t-il à proximité ?" },
    answer: {
      en: "We are on Adamu Street, New Town, Limbe, about 950 m from the Victoria Botanic Gardens and about 500 m from Limbe's black-sand beaches.",
      fr: "Nous sommes à Adamu Street, New Town, Limbe, à environ 950 m des jardins botaniques de Victoria et à environ 500 m des plages de sable noir de Limbe.",
    },
  },
  {
    id: "faq-power",
    question: { en: "Do you have backup electricity?", fr: "Avez-vous de l'électricité de secours ?" },
    answer: {
      en: "Yes. A standby generator starts automatically during a power cut to keep the fans, air conditioning and hot water running.",
      fr: "Oui. Un groupe électrogène de secours démarre automatiquement pendant une coupure pour maintenir les ventilateurs, la climatisation et l'eau chaude.",
    },
  },
  {
    id: "faq-checkin",
    question: { en: "What are the check-in and check-out times?", fr: "Quels sont les horaires d'arrivée et de départ ?" },
    answer: {
      en: "Check-in is from 12:00 and check-out is by 12:00. Tell the front desk in advance if you need a late check-out or an early check-in.",
      fr: "L'arrivée se fait à partir de 12h00 et le départ avant 12h00. Prévenez la réception à l'avance si vous avez besoin d'un départ tardif ou d'une arrivée tôt.",
    },
  },
];
