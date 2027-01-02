// ---------------------------------------------------------------------------
// Single place for the site address and the hotel's public contact details.
// Change SITE_URL to the custom domain when one is added.
// ---------------------------------------------------------------------------

export const SITE_URL = "https://jumbo-palace-hotel.netlify.app";
export const SITE_NAME = "Jumbo Palace Hotel";
export const DEFAULT_LOCALE = "en" as const;

// A real photo of the hotel, used for link previews.
export const OG_IMAGE = "/images/IMG-20240822-WA0067.webp";

// Confirmed contact details.
// The primary number takes calls and WhatsApp/bookings. The secondary number is
// calls only.
export const CONTACT = {
  phonePrimary: "+237 675 986 502",
  phoneSecondary: "+237 677 904 939",
  phonePrimaryHref: "tel:+237675986502",
  phoneSecondaryHref: "tel:+237677904939",
  whatsappNumber: "237675986502",
  whatsappHref: "https://wa.me/237675986502",
  bookingsHref: "https://wa.me/237675986502",
  facebookUrl: "https://web.facebook.com/profile.php?id=61579954046599",
  // Form and booking details are never sent here; this address is for email.
  email: "jumbopalacedesenate@gmail.com",
  emailHref: "mailto:jumbopalacedesenate@gmail.com",
} as const;

// The hotel's exact position on Google Maps.
export const MAP_COORDS = "4.008895,9.2168028";

// Embedded map, shown on the home and contact pages.
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_COORDS}&z=17&output=embed`;

// "Get directions" link, pointing at the hotel's coordinates.
export const MAPS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_COORDS}`;

// The hotel's public Google listing. Shown instead of on-site reviews.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/?q=place_id:ChIJW0rZTAhLYRARg5_KovFNxic";
