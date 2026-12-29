import { Check } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useBooking } from "../context/BookingContext";
import { PageHead } from "../components/PageHead";
import { roomsData, policies } from "../config/hotel";
import { PREVIEW_SHOW_UNCONFIRMED } from "../config/site";
import { formatXAF } from "../lib/forms";

export function Rooms() {
  const { t, pick } = useLanguage();
  const { openBookingModal } = useBooking();

  return (
    <>
      <PageHead title={t.rooms.title} intro={t.rooms.intro} />

      <section className="section">
        <div className="container stack">
          {PREVIEW_SHOW_UNCONFIRMED && <p className="notice notice--warn">{t.rooms.pendingNote}</p>}

          {roomsData.map((room) => (
            <article className="card" key={room.id}>
              <div className="room-row">
                <div className="room-row__media">
                  <img src={room.mainImage} alt={pick(room.name)} loading="lazy" decoding="async" />
                </div>
                <div className="room-row__body">
                  <h2>{pick(room.name)}</h2>
                  {PREVIEW_SHOW_UNCONFIRMED && (
                    <>
                      <div className="meta-row">
                        <span className="pill">{pick(room.capacity)}</span>
                        <span className="price">
                          {formatXAF(room.price)} <small>{t.rooms.perNight}</small>
                        </span>
                      </div>
                      <p style={{ color: "var(--ink-soft)" }}>{pick(room.description)}</p>
                    </>
                  )}

                  {PREVIEW_SHOW_UNCONFIRMED && (
                    <>
                      <h3 className="eyebrow" style={{ marginBottom: "0.5rem" }}>
                        {t.rooms.included}
                      </h3>
                      <ul className="features">
                        {room.features.map((feature, index) => (
                          <li key={index}>
                            <Check size={16} aria-hidden="true" />
                            {pick(feature)}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  <div className="actions-row">
                    <button type="button" className="btn btn--primary" onClick={() => openBookingModal(room.id)}>
                      {t.rooms.requestRoom}
                    </button>
                  </div>

                  {PREVIEW_SHOW_UNCONFIRMED && (
                    <p style={{ marginTop: "1rem", marginBottom: 0, color: "var(--ink-soft)", fontSize: "0.9rem" }}>
                      {pick(policies.checkIn)} · {pick(policies.checkOut)}
                    </p>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
