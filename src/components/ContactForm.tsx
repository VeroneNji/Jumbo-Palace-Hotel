import { useState } from "react";
import type { FormEvent } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { openWhatsApp } from "../lib/whatsapp";
import { isValidEmail, isValidPhone } from "../lib/forms";

interface Errors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

const EMPTY = { name: "", phone: "", email: "", message: "" };

/** Contact form. Opens WhatsApp with the message ready to send. */
export function ContactForm() {
  const { t, locale } = useLanguage();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Errors>({});

  const labels =
    locale === "fr"
      ? { intro: "Message envoyé depuis le site", name: "Nom", phone: "Téléphone", email: "E-mail", message: "Message" }
      : { intro: "Message sent from the website", name: "Name", phone: "Phone", email: "Email", message: "Message" };

  function validate(v: typeof EMPTY): Errors {
    const found: Errors = {};
    if (!v.name.trim()) found.name = t.form.required;
    if (!v.phone.trim()) found.phone = t.form.required;
    else if (!isValidPhone(v.phone)) found.phone = t.form.invalidPhone;
    if (v.email.trim() && !isValidEmail(v.email)) found.email = t.form.invalidEmail;
    if (!v.message.trim()) found.message = t.form.required;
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
    ];
    if (values.email.trim()) lines.push(`${labels.email}: ${values.email.trim()}`);
    lines.push(`${labels.message}: ${values.message.trim()}`);
    openWhatsApp(lines.join("\n"));
  }

  const set = (key: keyof typeof EMPTY, value: string) => setValues((v) => ({ ...v, [key]: value }));

  return (
    <form className="form-grid" onSubmit={onSubmit} noValidate>
      <div className={`field${errors.name ? " field--error" : ""}`}>
        <label htmlFor="c-name">{t.form.name}</label>
        <input
          id="c-name"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => set("name", e.target.value)}
          aria-invalid={Boolean(errors.name)}
        />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </div>

      <div className={`field${errors.phone ? " field--error" : ""}`}>
        <label htmlFor="c-phone">{t.form.phone}</label>
        <input
          id="c-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => set("phone", e.target.value)}
          aria-invalid={Boolean(errors.phone)}
        />
        {errors.phone && <span className="field__error">{errors.phone}</span>}
      </div>

      <div className={`field${errors.email ? " field--error" : ""}`}>
        <label htmlFor="c-email">
          {t.form.email} <span className="hint">({t.form.optional})</span>
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email && <span className="field__error">{errors.email}</span>}
      </div>

      <div className={`field${errors.message ? " field--error" : ""}`}>
        <label htmlFor="c-message">{t.form.message}</label>
        <textarea
          id="c-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && <span className="field__error">{errors.message}</span>}
      </div>

      <p className="notice">{t.contact.formNote}</p>

      <div>
        <button type="submit" className="btn btn--primary">
          {t.cta.whatsapp}
        </button>
      </div>
    </form>
  );
}
