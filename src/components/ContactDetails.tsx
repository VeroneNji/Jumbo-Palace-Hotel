import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { CONTACT, MAPS_URL } from "../config/site";
import { hotel, servicesData } from "../config/hotel";

/** The hotel's contact details, in one place. */
export function ContactDetails() {
  const { t, pick } = useLanguage();
  const frontDesk = servicesData.find((service) => service.id === "front-desk");

  return (
    <ul className="detail-list">
      <li>
        <Phone size={18} aria-hidden="true" />
        <span>
          <strong>{t.contact.phoneHeading}</strong>
          <a href={CONTACT.phonePrimaryHref}>{CONTACT.phonePrimary}</a>
          <br />
          <a href={CONTACT.phoneSecondaryHref}>{CONTACT.phoneSecondary}</a>
          <span className="hint"> ({t.contact.phoneHint})</span>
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
      {frontDesk?.hours && (
        <li>
          <Clock size={18} aria-hidden="true" />
          <span>
            <strong>{t.contact.hoursHeading}</strong>
            {pick(frontDesk.hours)}
          </span>
        </li>
      )}
    </ul>
  );
}
