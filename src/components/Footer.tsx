import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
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
      <div className="container site-foot__grid">
        <div>
          <span className="site-foot__brand">
            <span className="site-foot__mark" aria-hidden="true">
              JP
            </span>
            <strong>{hotel.name}</strong>
          </span>
          <p style={{ marginBottom: "0.35rem", color: "#e9d3ab", fontWeight: 600 }}>
            {pick(hotel.tagline)}
          </p>
          <p style={{ maxWidth: "26rem" }}>{hotel.addressFull}</p>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
          >
            <MapPin size={16} aria-hidden="true" />
            {t.cta.directions}
          </a>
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
            <li>
              <a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
            </li>
          </ul>

          <h3 style={{ marginTop: "1.1rem" }}>{t.footer.hoursHeading}</h3>
          <ul>
            {hours.map((service) => (
              <li key={service.id}>
                {pick(service.title)}: {pick(service.hours!)}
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
