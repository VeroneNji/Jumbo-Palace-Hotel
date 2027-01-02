import { Link } from "react-router-dom";
import { Facebook, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { CONTACT, MAPS_URL } from "../config/site";
import { hotel, servicesData } from "../config/hotel";

const PAGES: { to: string; key: "home" | "rooms" | "services" | "gallery" | "about" | "reviews" | "faq" | "contact" }[] = [
  { to: "/", key: "home" },
  { to: "/rooms", key: "rooms" },
  { to: "/services", key: "services" },
  { to: "/gallery", key: "gallery" },
  { to: "/about", key: "about" },
  { to: "/reviews", key: "reviews" },
  { to: "/faq", key: "faq" },
  { to: "/contact", key: "contact" },
];

export function Footer() {
  const { t, pick } = useLanguage();
  const year = new Date().getFullYear();
  const hours = servicesData.filter((service) => service.hours);

  return (
    <footer className="site-foot">
      <span className="site-foot__watermark" aria-hidden="true">
        {hotel.name}
      </span>

      <div className="container site-foot__grid">
        <div>
          <span className="site-foot__brand">
            <span className="site-foot__mark" aria-hidden="true">
              JP
            </span>
            <span>
              <span className="site-foot__title">{hotel.name}</span>
              <span className="site-foot__tagline">{pick(hotel.tagline)}</span>
            </span>
          </span>
          <p className="site-foot__desc">{hotel.addressFull}</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", marginTop: "0.75rem" }}
          >
            <MapPin size={16} aria-hidden="true" />
            {t.cta.directions}
          </a>
          <div className="site-foot__socials">
            <a
              className="site-foot__social"
              href={CONTACT.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook size={18} aria-hidden="true" />
            </a>
            <a
              className="site-foot__social"
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.cta.whatsapp}
            >
              <MessageCircle size={18} aria-hidden="true" />
            </a>
            <a className="site-foot__social" href={CONTACT.emailHref} aria-label={CONTACT.email}>
              <Mail size={18} aria-hidden="true" />
            </a>
            <a className="site-foot__social" href={CONTACT.phonePrimaryHref} aria-label={CONTACT.phonePrimary}>
              <Phone size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <h3>{t.footer.siteHeading}</h3>
          <ul>
            {PAGES.map((page) => (
              <li key={page.to}>
                <Link to={page.to}>{t.nav[page.key]}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>{t.footer.contactHeading}</h3>
          <ul>
            <li>
              <a href={CONTACT.phonePrimaryHref}>{CONTACT.phonePrimary}</a>
            </li>
            <li>
              <a href={CONTACT.phoneSecondaryHref}>{CONTACT.phoneSecondary}</a>
            </li>
            <li>
              <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                {t.cta.whatsapp}
              </a>
            </li>
            <li>
              <a href={CONTACT.emailHref}>{CONTACT.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3>{t.footer.hoursHeading}</h3>
          <ul className="site-foot__hours">
            {hours.map((service) => (
              <li key={service.id}>
                <span>{pick(service.title)}</span>
                <span className="spec-val">{pick(service.hours!)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container site-foot__bottom">
        <span>
          © {year} {hotel.name}. {t.footer.rights}
        </span>
        <span>
          {t.footer.poweredByPrefix} {hotel.poweredBy}
        </span>
        <Link to="/privacy">{t.footer.privacy}</Link>
      </div>
    </footer>
  );
}
