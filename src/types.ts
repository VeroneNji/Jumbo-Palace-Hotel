export interface Room {
  id: string;
  title: string;
  type: string;
  price: number; // XAF
  description: string;
  features: string[];
  mainImage: string;
  images: string[];
}

export interface Review {
  id: string;
  name: string;
  text: string;
  rating: number;
  country: string;
  date: string;
  badge?: string;
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "booking" | "rooms" | "facilities" | "location" | "payments" | "services";
}

export interface BookingData {
  fullName: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  roomType: string;
  guests: number;
  specialRequests: string;
}
