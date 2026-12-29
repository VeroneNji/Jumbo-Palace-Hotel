import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useBooking } from "../context/BookingContext";
import { CONTACT } from "../config/site";

/** Fixed bottom action bar for phones: call, WhatsApp, book. */
export function MobileBar() {
  const { t } = useLanguage();
  const { openBookingModal } = useBooking();

  return (
    <nav className="mobile-bar" aria-label={t.nav.menu}>
      <a href={CONTACT.phonePrimaryHref}>
        <Phone size={20} aria-hidden="true" />
        <span>{t.cta.call}</span>
      </a>
      <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={20} aria-hidden="true" />
        <span>{t.cta.whatsapp}</span>
      </a>
      <button type="button" className="is-primary" onClick={() => openBookingModal()}>
        <CalendarCheck size={20} aria-hidden="true" />
        <span>{t.cta.book}</span>
      </button>
    </nav>
  );
}
