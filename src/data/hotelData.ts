import { Room, Review, Service, FAQItem } from "../types";

export const hotelInfo = {
  name: "Jumbo Palace Hotel",
  tagline: "Excellence in Practice",
  foundedYear: 1984,
  experienceYears: new Date().getFullYear() - 1984, // 1984 founded
  address: "Adamu Street, New Town, Limbe, South West Region, Cameroon",
  phoneNumbers: ["+237 675 986 502", "+237 677 904 939"],
  email: "info@jumbopalace.com",
  whatsappUrl: "https://api.whatsapp.com/send?phone=237677904939",
  facebookUrl: "https://web.facebook.com/profile.php?id=61579954046599",
  poweredBy: "Arreyginal Technologies",
  copyright: `© ${new Date().getFullYear()} Jumbo Palace Hotel`,
  hours: "24/7 Front Desk Support",
  stats: {
    roomsCount: 34,
    rating: 4.8,
    experience: new Date().getFullYear() - 1984,
    location: "Heart of Limbe"
  }
};

export const roomsData: Room[] = [
  {
    id: "executive-suite",
    title: "Executive Suite",
    type: "Executive Suite",
    price: 25000,
    description: "Our executive rooms are complemented with modern and luxurious amenities for a wonderful stay. Air conditioned with a private balcony offering premium ventilation and refined comfort for business executives or group visits.",
    features: ["🛏 Luxury Bed", "📺 Flat screen TV", "❄️ Air Conditioning", "🚿 Hot & Cold Bath", "🧊 Mini-fridge", "📶 High-speed Wi-Fi", "🍽 Restaurant Access", "🅿️ Secure Parking", "🍹 Snack Bar Access", "🏞 Private Balcony"],
    mainImage: "/images/IMG-20240822-WA0056-7.webp",
    images: [
      "/images/IMG-20240822-WA0056-7.webp",
      "/images/IMG-20240822-WA0059-7.webp",
      "/images/IMG-20240822-WA0057-7.webp",
      "/images/IMG-20240822-WA0058-7.webp"
    ]
  },
  {
    id: "club-room",
    title: "Club Room",
    type: "Standard Room",
    price: 15000,
    description: "We offer 15 club rooms designed with a vibrant, welcoming touch to enhance your spirits for a happening holiday. A perfect blend of comfort and budget-friendly access in the heart of Limbe.",
    features: ["🛏 Comfortable Bed", "📺 Color TV", "🌀 Cool Air Fan", "🚿 Hot & Cold Bath", "📶 Secure Wi-Fi", "🍽 Restaurant Access", "🅿️ Secure Parking", "🍹 Snack Bar Access"],
    mainImage: "/images/IMG-20240822-WA0056-5.webp",
    images: [
      "/images/IMG-20240822-WA0056-5.webp",
      "/images/IMG-20240822-WA0059-7.webp",
      "/images/IMG-20240822-WA0058-7.webp"
    ]
  }
];

export const reviewsData: Review[] = [
  {
    id: "rev-1",
    name: "Theresa N.",
    text: "Jumbo Palace is a real home away from home. Being one of the most historical establishments in Limbe, it has aged like fine wine. The hospitality is unmatched!",
    rating: 5,
    country: "Cameroon",
    date: "May 12, 2026",
    badge: "Verified Guest"
  },
  {
    id: "rev-2",
    name: "Dr. Samuel E.",
    text: "The newly expanded facilities are wonderful. The executive suite is incredibly spacious with superb cooling, hot water, and a cozy private balcony. The staff treated me like family.",
    rating: 5,
    country: "United Kingdom",
    date: "April 28, 2026",
    badge: "Business Traveler"
  },
  {
    id: "rev-3",
    name: "Amadou B.",
    text: "Prime location in Adamu Street, Limbe! I could easily catch the local nightlife and get to the beach in minutes. The standby generator is a lifesaver during power outages. Strongly recommend.",
    rating: 5,
    country: "Senegal",
    date: "March 15, 2026",
    badge: "Frequent Flyer"
  },
  {
    id: "rev-4",
    name: "Clarisse M.",
    text: "Clean, budget-friendly, and very quiet despite being in the center of New Town. The Snack Bar has absolute class. Warm welcomes throughout. Keep it up!",
    rating: 4.8,
    country: "Cameroon",
    date: "February 20, 2026",
    badge: "Weekend Escape"
  }
];

export const servicesData: Service[] = [
  {
    id: "srv-restaurant",
    title: "Premium Restaurant",
    icon: "Utensils",
    description: "Our newly upgraded restaurant offers gourmet local dishes, fresh Cameroonian sea-food breakfasts, and fine continental cuisine crafted by expert chefs. Open from 7:00 AM to 10:00 PM.",
    image: "/images/IMG-20240822-WA0069-1.webp"
  },
  {
    id: "srv-generator",
    title: "Standby Electrical Generator",
    icon: "Zap",
    description: "Never worry about power interruptions. Our heavy-duty on-site standby generator guarantees active electricity, fully charged rooms, and operational air conditioning 24/7.",
    image: "/images/IMG-20240822-WA0067.webp"
  },
  {
    id: "srv-parking",
    title: "Secure Integrated Parking",
    icon: "ShieldCheck",
    description: "Enjoy absolute peace of mind. Our gated hotel enclosure offers spacious parking, fully watched by active on-site security personnel day and night.",
    image: "/images/IMG-20240822-WA0061-1.webp"
  },
  {
    id: "srv-bar",
    title: "Exclusive Snack Bar",
    icon: "GlassWater",
    description: "Unwind at our sophisticated snack bar offering micro-brewed draft beers, fresh tropical drinks, coffees, and a relaxed, premium music atmosphere. Open 10:00 AM to Midnight.",
    image: "/images/IMG-20240822-WA0072.webp"
  },
  {
    id: "srv-reception",
    title: "24/7 Premium Concierge",
    icon: "ConciergeBell",
    description: "Our front desk is staffed non-stop to assist with reservation entries, luggage management, taxi bookings, and local tourism inquiries around Limbe.",
    image: "/images/IMG-20240822-WA0059-7.webp"
  }
];

export const galleryData = [
  { url: "/images/IMG-20240822-WA0067.webp", category: "exterior", caption: "Hotel Building Exterior" },
  { url: "/images/IMG-20240822-WA0061-1.webp", category: "exterior", caption: "Hotel Frontage and Parking" },
  { url: "/images/IMG-20240822-WA0056-7.webp", category: "rooms", caption: "Executive Suite Bed" },
  { url: "/images/IMG-20240822-WA0057-7.webp", category: "rooms", caption: "Guest Room Wardrobe and Fan" },
  { url: "/images/IMG-20240822-WA0058-7.webp", category: "rooms", caption: "Guest Bathroom" },
  { url: "/images/IMG-20240822-WA0059-7.webp", category: "rooms", caption: "Guest Room Study Desk" },
  { url: "/images/IMG-20240822-WA0069-1.webp", category: "snack-bar", caption: "Snack Bar Lounge Seating" },
  { url: "/images/IMG-20240822-WA0072.webp", category: "snack-bar", caption: "Snack Bar Drinks Display" }
];

export const faqsData: FAQItem[] = [
  {
    id: "faq-1",
    question: "How do I make a reservation at Jumbo Palace Hotel?",
    answer: "You can book directly using our website's 'Book Now' system. It creates an automatic custom invoice details list and lets you immediately send it via secure WhatsApp or complete our Contact Form. Alternatively, call us directly at +237 675 986 502 or +237 677 904 939.",
    category: "booking"
  },
  {
    id: "faq-2",
    question: "What is the difference between Executive Suite and Club Room?",
    answer: "Our Executive Suite (XAF 25,000/night) features high-fidelity remote Air Conditioning, flat screen TV entertainment, standard hot/cold showers, a mini-fridge, and a private balcony. The Club Room (XAF 15,000/night) offers superb budget values with cool airflow fan systems, flat TV entertainment, private showers, and access to all standard hotel amenities.",
    category: "rooms"
  },
  {
    id: "faq-3",
    question: "What amenities are included in my stay?",
    answer: "All booked rooms include gated hotel entry parking, high-capacity standby electrical generator lines, fast safe Wi-Fi networks, room service access, and entry to our newly updated restaurant and exclusive snack bar.",
    category: "facilities"
  },
  {
    id: "faq-4",
    question: "Where is Jumbo Palace Hotel located in Limbe?",
    answer: "We are ideally situated at Adamu Street in New Town, Limbe, South West Region, Cameroon. This puts us in the absolute center with rapid beach paths, Botanic Garden access lanes, and a vibrant local nightlife surroundings.",
    category: "location"
  },
  {
    id: "faq-5",
    question: "Do you have backup electricity in case of blackouts?",
    answer: "Yes, we have our own high-fidelity automatic Backup Standby Electrical Generator. It fires immediately to keep all bedroom cooling systems, hot water systems, and security surveillance active 24 hours a day.",
    category: "facilities"
  },
  {
    id: "faq-6",
    question: "What are the check-in and check-out policies?",
    answer: "Check-in is custom flexible to accommodate travel plans, but our standard starts at 12:00 PM. Check-out is at 12:00 PM. Please communicate in advance if you require late check-out or extremely early morning check-in.",
    category: "booking"
  }
];
