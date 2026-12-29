import { CONTACT } from "../config/site";

/**
 * Build a wa.me link with a prepared message.
 * Nothing reaches the hotel until the visitor taps Send inside WhatsApp.
 */
export function whatsappLink(message: string): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Open WhatsApp with the prepared message. */
export function openWhatsApp(message: string): void {
  const url = whatsappLink(message);
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) window.location.href = url;
}
