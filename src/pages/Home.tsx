import { Link } from "react-router-dom";
import { MapPin, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useBooking } from "../context/BookingContext";
import { CONTACT, MAPS_URL, MAP_EMBED_URL } from "../config/site";
import { hotel, roomsData, servicesData, galleryData, stats } from "../config/hotel";
import { ServiceCard } from "../components/ServiceCard";
import { formatXAF } from "../lib/forms";

export function Home() {
  const { t, pick } = useLanguage();
  const { openBookingModal } = useBooking();
  const photos = galleryData.slice(0, 6);
  const frontDesk = servicesData.find((service) => service.id === "front-desk");

  return (
    <>
      <section className="hero">
        <div className="hero__media">
          <img src="/images/IMG-20240822-WA0061-1.webp" alt="" />
        </div>
        <div className="container hero__body">
          <p className="hero__kicker">{t.home.kicker}</p>
          <h1 className="hero__title">{hotel.name}</h1>
          <p className="hero__tagline">{pick(hotel.tagline)}</p>
          <p className="hero__text">{t.home.subtitle}</p>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={() => openBookingModal()}>
              {t.home.primaryCta}
            </button>
            <a
              className="btn btn--ghost"
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.home.secondaryCta}
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.nav.rooms}</p>
            <h2>{t.home.roomsHeading}</h2>
            <p className="lede">{t.home.roomsIntro}</p>
          </div>
          <div className="grid grid--2">
            {roomsData.map((room) => (
              <article className="card" key={room.id}>
                <div className="media">
                  <img src={room.mainImage} alt={pick(room.name)} loading="lazy" decoding="async" />
                </div>
                <div className="card__body">
                  <h3 className="card__title">{pick(room.name)}</h3>
                  <div className="meta-row">
                    <span className="pill">{pick(room.capacity)}</span>
                    <span className="price">
                      {formatXAF(room.price)} <small>{t.rooms.perNight}</small>
                    </span>
                  </div>
                  <p style={{ color: "var(--ink-soft)" }}>{pick(room.description)}</p>
                  <div className="actions-row">
                    <button type="button" className="btn btn--primary" onClick={() => openBookingModal(room.id)}>
                      {t.rooms.requestRoom}
                    </button>
                    <Link className="btn btn--outline" to="/rooms">
                      {t.nav.rooms}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.nav.services}</p>
            <h2>{t.home.facilitiesHeading}</h2>
            <p className="lede">{t.home.facilitiesIntro}</p>
          </div>
          <div className="grid grid--3">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <div className="section-head">
              <p className="eyebrow">{t.home.legacyHeading}</p>
              <h2>{hotel.name}</h2>
              <p className="lede">{t.home.legacyBody}</p>
            </div>
            <div className="actions-row">
              <Link className="btn btn--outline" to="/about">
                {t.home.readStory}
              </Link>
            </div>
          </div>
          <div className="grid">
            <div className="card">
              <div className="card__body">
                <h3 className="card__title">{t.home.statsHeading}</h3>
                <ul className="stat-list">
                  <li>
                    <strong>{stats.years}</strong>
                    <span>{t.home.statYearsLabel}</span>
                  </li>
                  <li>
                    <strong>{stats.rooms}</strong>
                    <span>{t.home.statRoomsLabel}</span>
                  </li>
                  <li>
                    <strong>{t.home.statOpenValue}</strong>
                    <span>{t.home.statOpenLabel}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.nav.gallery}</p>
            <h2>{t.home.photosHeading}</h2>
            <p className="lede">{t.home.photosIntro}</p>
          </div>
          <div className="gallery-grid">
            {photos.map((photo, index) => (
              <Link className="gallery-item" to="/gallery" key={photo.url + index}>
                <img src={photo.url} alt={pick(photo.caption)} loading="lazy" decoding="async" />
                <span className="gallery-item__caption">{pick(photo.caption)}</span>
              </Link>
            ))}
          </div>
          <div className="actions-row">
            <Link className="btn btn--outline" to="/gallery">
              {t.home.allPhotos}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{t.nav.contact}</p>
            <h2>{t.nearby.heading}</h2>
            <p className="lede">{t.nearby.intro}</p>
          </div>
          <div className="grid grid--2">
            {t.nearby.items.map((item) => (
              <article className="card" key={item.title}>
                <div className="card__body">
                  <h3 className="card__title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <MapPin size={18} aria-hidden="true" style={{ color: "var(--primary)", flex: "none" }} />
                    {item.title}
                  </h3>
                  <p style={{ margin: 0, color: "var(--ink-soft)" }}>{item.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <div className="section-head">
              <p className="eyebrow">{t.nav.contact}</p>
              <h2>{t.home.locationHeading}</h2>
              <p className="lede">{t.home.locationIntro}</p>
            </div>
            <div className="actions-row">
              <a className="btn btn--primary" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
                <MapPin size={18} aria-hidden="true" />
                {t.cta.directions}
              </a>
              <a className="btn btn--outline" href={CONTACT.phonePrimaryHref}>
                <Phone size={18} aria-hidden="true" />
                {CONTACT.phonePrimary}
              </a>
            </div>
          </div>
          <div className="card">
            <div className="card__body">
              <h3 className="card__title">{hotel.name}</h3>
              <p style={{ color: "var(--ink-soft)" }}>{hotel.addressFull}</p>
              {frontDesk?.hours && (
                <p style={{ margin: 0, color: "var(--ink-soft)" }}>
                  {t.contact.hoursHeading}: {pick(frontDesk.hours)}
                </p>
              )}
            </div>
          </div>
        </div>
        <div className="map-embed" style={{ marginTop: "2.5rem" }}>
          <iframe
            title="Map to Jumbo Palace Hotel, Limbe"
            src={MAP_EMBED_URL}
            width="100%"
            height="360"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>

      <section className="section cta-band">
        <div className="container">
          <h2>{t.home.roomsHeading}</h2>
          <p>{t.home.subtitle}</p>
          <div className="actions-row">
            <button type="button" className="btn btn--primary" onClick={() => openBookingModal()}>
              {t.home.primaryCta}
            </button>
            <a
              className="btn btn--ghost"
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.cta.whatsapp}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
