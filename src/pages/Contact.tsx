import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ContactForm } from "../components/ContactForm";
import { ContactDetails } from "../components/ContactDetails";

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
              <h2 style={{ fontSize: "1.3rem" }}>{t.contact.fallbackHeading}</h2>
              <ContactDetails />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
