import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useBooking } from "../context/BookingContext";
import { openWhatsApp } from "../lib/whatsapp";
import { formatXAF, isValidPhone, nightsBetween, todayISO } from "../lib/forms";
import { roomsData } from "../config/hotel";
import { PREVIEW_SHOW_UNCONFIRMED } from "../config/site";

interface Values {
  name: string;
  phone: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  message: string;
}

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  name: "",
  phone: "",
  roomId: "",
  checkIn: "",
  checkOut: "",
  guests: "1",
  message: "",
};

/** Booking request form. Builds a WhatsApp message; nothing is received until Send. */
export function BookingModal() {
  const { t, locale, pick } = useLanguage();
  const { isModalOpen, selectedRoomId, closeBookingModal } = useBooking();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const labels =
    locale === "fr"
      ? {
          intro: "Demande de réservation depuis le site",
          name: "Nom",
          phone: "Téléphone",
          room: "Chambre",
          any: "Peu importe",
          checkIn: "Arrivée",
          checkOut: "Départ",
          guests: "Personnes",
          nights: "Nuits",
          rate: "Tarif par nuit",
          total: "Total estimé",
          estimate: "Estimation, à confirmer par l'hôtel.",
          message: "Message",
        }
      : {
          intro: "Booking request from the website",
          name: "Name",
          phone: "Phone",
          room: "Room",
          any: "No preference",
          checkIn: "Check-in",
          checkOut: "Check-out",
          guests: "Guests",
          nights: "Nights",
          rate: "Nightly rate",
          total: "Estimated total",
          estimate: "Estimate only, to be confirmed by the hotel.",
          message: "Message",
        };

  // Seed the room selection each time the modal opens.
  useEffect(() => {
    if (!isModalOpen) return;
    setValues((v) => ({ ...v, roomId: selectedRoomId ?? "" }));
    setErrors({});
  }, [isModalOpen, selectedRoomId]);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBookingModal();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isModalOpen, closeBookingModal]);

  const min = todayISO();
  const nights = nightsBetween(values.checkIn, values.checkOut);
  const room = roomsData.find((r) => r.id === values.roomId);
  const showRates = PREVIEW_SHOW_UNCONFIRMED && Boolean(room);
  const total = showRates && room ? room.price * nights : 0;

  function validate(v: Values): Errors {
    const found: Errors = {};
    if (!v.name.trim()) found.name = t.form.required;
    if (!v.phone.trim()) found.phone = t.form.required;
    else if (!isValidPhone(v.phone)) found.phone = t.form.invalidPhone;
    if (!v.checkIn) found.checkIn = t.form.required;
    else if (v.checkIn < min) found.checkIn = t.form.pastDate;
    if (!v.checkOut) found.checkOut = t.form.required;
    else if (v.checkIn && v.checkOut <= v.checkIn) found.checkOut = t.form.checkOutAfter;
    const guests = Number(v.guests);
    if (!Number.isInteger(guests) || guests < 1 || guests > 10) found.guests = t.form.guestsRange;
    return found;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const lines = [
      labels.intro,
      `${labels.name}: ${values.name.trim()}`,
      `${labels.phone}: ${values.phone.trim()}`,
      `${labels.room}: ${room ? pick(room.name) : labels.any}`,
      `${labels.checkIn}: ${values.checkIn}`,
      `${labels.checkOut}: ${values.checkOut}`,
      `${labels.guests}: ${values.guests}`,
      `${labels.nights}: ${nights}`,
    ];
    if (showRates && room) {
      lines.push(`${labels.rate}: ${formatXAF(room.price)}`);
      lines.push(`${labels.total}: ${formatXAF(total)} (${labels.estimate})`);
    }
    if (values.message.trim()) lines.push(`${labels.message}: ${values.message.trim()}`);
    openWhatsApp(lines.join("\n"));
    closeBookingModal();
  }

  const set = (key: keyof Values, value: string) => setValues((v) => ({ ...v, [key]: value }));

  if (!isModalOpen) return null;

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={t.booking.title} onClick={closeBookingModal}>
      <div className="modal__panel" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal__close" onClick={closeBookingModal} aria-label={t.nav.close}>
          <X size={20} aria-hidden="true" />
        </button>

        <h2>{t.booking.title}</h2>
        <p style={{ color: "var(--ink-soft)" }}>{t.booking.intro}</p>

        <form className="form-grid" onSubmit={onSubmit} noValidate>
          <div className={`field${errors.name ? " field--error" : ""}`}>
            <label htmlFor="b-name">{t.form.name}</label>
            <input
              id="b-name"
              autoComplete="name"
              value={values.name}
              onChange={(e) => set("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name && <span className="field__error">{errors.name}</span>}
          </div>

          <div className={`field${errors.phone ? " field--error" : ""}`}>
            <label htmlFor="b-phone">{t.form.phone}</label>
            <input
              id="b-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => set("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <span className="field__error">{errors.phone}</span>}
          </div>

          <div className="field">
            <label htmlFor="b-room">{t.booking.roomType}</label>
            <select id="b-room" value={values.roomId} onChange={(e) => set("roomId", e.target.value)}>
              <option value="">{t.booking.any}</option>
              {roomsData.map((option) => (
                <option key={option.id} value={option.id}>
                  {pick(option.name)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-grid form-grid--2">
            <div className={`field${errors.checkIn ? " field--error" : ""}`}>
              <label htmlFor="b-in">{t.form.checkIn}</label>
              <input
                id="b-in"
                type="date"
                min={min}
                value={values.checkIn}
                onChange={(e) => set("checkIn", e.target.value)}
                aria-invalid={Boolean(errors.checkIn)}
              />
              {errors.checkIn && <span className="field__error">{errors.checkIn}</span>}
            </div>

            <div className={`field${errors.checkOut ? " field--error" : ""}`}>
              <label htmlFor="b-out">{t.form.checkOut}</label>
              <input
                id="b-out"
                type="date"
                min={values.checkIn || min}
                value={values.checkOut}
                onChange={(e) => set("checkOut", e.target.value)}
                aria-invalid={Boolean(errors.checkOut)}
              />
              {errors.checkOut && <span className="field__error">{errors.checkOut}</span>}
            </div>
          </div>

          <div className={`field${errors.guests ? " field--error" : ""}`}>
            <label htmlFor="b-guests">{t.form.guests}</label>
            <input
              id="b-guests"
              type="number"
              min={1}
              max={10}
              step={1}
              value={values.guests}
              onChange={(e) => set("guests", e.target.value)}
              aria-invalid={Boolean(errors.guests)}
            />
            {errors.guests && <span className="field__error">{errors.guests}</span>}
          </div>

          <div className="field">
            <label htmlFor="b-message">
              {t.form.message} <span className="hint">({t.form.optional})</span>
            </label>
            <textarea
              id="b-message"
              rows={3}
              value={values.message}
              onChange={(e) => set("message", e.target.value)}
            />
          </div>

          {showRates && room && (
            <div className="summary">
              <div className="summary__row">
                <span>{t.booking.nightlyRate}</span>
                <span>{formatXAF(room.price)}</span>
              </div>
              <div className="summary__row">
                <span>
                  {nights} {nights === 1 ? t.booking.night : t.booking.nights}
                </span>
                <span>{formatXAF(total)}</span>
              </div>
              <div className="summary__row summary__row--total">
                <span>{t.booking.estimatedTotal}</span>
                <span>{formatXAF(total)}</span>
              </div>
              <p style={{ margin: 0, fontSize: "0.82rem", color: "var(--ink-soft)" }}>
                {t.booking.estimateNote}
              </p>
            </div>
          )}

          {Object.keys(errors).length > 0 && <p className="field__error">{t.form.fixErrors}</p>}

          <p className="notice">{t.booking.note}</p>

          <div>
            <button type="submit" className="btn btn--primary btn--block">
              {t.booking.send}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
