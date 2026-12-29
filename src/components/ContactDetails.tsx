import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { CONTACT, MAPS_URL } from "../config/site";
import { hotel } from "../config/hotel";

/** The hotel's contact details, in one place. */
export function ContactDetails() {
  const { t } = useLanguage();

  return (
    <ul className="detail-list">
      <li>
        <Phone size={18} aria-hidden="true" />
        <span>
          <strong>{t.contact.phoneHeading}</strong>
          <a href={CONTACT.phonePrimaryHref}>{CONTACT.phonePrimary}</a>
          <br />
          <a href={CONTACT.phoneSecondaryHref}>{CONTACT.phoneSecondary}</a>
        </span>
      </li>
      <li>
        <MessageCircle size={18} aria-hidden="true" />
        <span>
          <strong>{t.contact.whatsappHeading}</strong>
          <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
            {t.cta.whatsapp}
          </a>
        </span>
      </li>
      <li>
        <Mail size={18} aria-hidden="true" />
        <span>
          <strong>{t.contact.emailHeading}</strong>
          <a href={CONTACT.emailHref}>{CONTACT.email}</a>
        </span>
      </li>
      <li>
        <MapPin size={18} aria-hidden="true" />
        <span>
          <strong>{t.contact.addressHeading}</strong>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            {hotel.addressFull}
          </a>
        </span>
      </li>
    </ul>
  );
}
