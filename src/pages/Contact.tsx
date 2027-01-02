import { MapPin } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ContactForm } from "../components/ContactForm";
import { ContactDetails } from "../components/ContactDetails";
import { CONTACT, MAPS_URL, MAP_EMBED_URL } from "../config/site";

export function Contact() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.contact.title} intro={t.contact.intro} />

      <section className="section">
        <div className="container two-col">
          <div>
            <h2>{t.contact.formHeading}</h2>
            <ContactForm />
          </div>

          <aside className="card">
            <div className="card__body">
              <p className="eyebrow">{t.contact.est}</p>
              <h2 style={{ fontSize: "1.3rem" }}>{t.contact.fallbackHeading}</h2>
              <ContactDetails />
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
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

          <div className="section-head" style={{ marginTop: "2.5rem" }}>
            <h2>{t.contact.directionsHeading}</h2>
            <p className="lede">{t.contact.directions}</p>
          </div>
          <div className="actions-row">
            <a className="btn btn--primary" href={MAPS_URL} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} aria-hidden="true" />
              {t.cta.directions}
            </a>
            <a className="btn btn--outline" href={CONTACT.phonePrimaryHref}>
              {CONTACT.phonePrimary}
            </a>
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
        </div>
      </section>
    </>
  );
}
