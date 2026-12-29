// ---------------------------------------------------------------------------
// Single place for the site address and the hotel's public contact details.
// Change SITE_URL to the custom domain when one is added.
// ---------------------------------------------------------------------------

export const SITE_URL = "https://jumbopalace.netlify.app";
export const SITE_NAME = "Jumbo Palace Hotel";
export const DEFAULT_LOCALE = "en" as const;

export const SITE_DESCRIPTION =
  "Jumbo Palace Hotel on Adamu Street, New Town, Limbe, Cameroon. Comfortable rooms, a restaurant and a snack bar. Book by phone or WhatsApp.";

// A real photo of the hotel, used for link previews.
export const OG_IMAGE = "/images/IMG-20240822-WA0067.webp";

// Confirmed contact details (calls + WhatsApp/bookings).
export const CONTACT = {
  phonePrimary: "+237 675 986 502",
  phoneSecondary: "+237 677 904 939",
  phonePrimaryHref: "tel:+237675986502",
  phoneSecondaryHref: "tel:+237677904939",
  whatsappNumber: "237677904939",
  whatsappHref: "https://wa.me/237677904939",
  bookingsHref: "https://wa.me/237677904939",
  facebookUrl: "https://web.facebook.com/profile.php?id=61579954046599",
  // Temporary placeholder. Replace in this one place when a new address is given.
  // Form and booking details are never sent here.
  email: "info@jumbopalace.com",
  emailHref: "mailto:info@jumbopalace.com",
} as const;

// Location search link used by "Get directions".
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Jumbo Palace Hotel, Adamu Street, New Town, Limbe, Cameroon");

// The hotel's public Google listing. Shown instead of on-site reviews.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/?q=place_id:ChIJW0rZTAhLYRARg5_KovFNxic";

// ---------------------------------------------------------------------------
// Preview gate.
// Prices, room features, facilities and opening hours are NOT yet confirmed by
// the owner. They stay visible on the preview branch only.
// Set this to false (or remove the flagged blocks) before merging to main.
// ---------------------------------------------------------------------------
export const PREVIEW_SHOW_UNCONFIRMED = true;
