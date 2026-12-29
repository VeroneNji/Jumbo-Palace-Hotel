import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ContactDetails } from "../components/ContactDetails";

export function About() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.about.title} intro={t.about.intro} />

      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <p>{t.about.body1}</p>
            <p>{t.about.body2}</p>
          </div>

          <aside className="card">
            <div className="card__body">
              <h2 style={{ fontSize: "1.3rem" }}>{t.about.contactHeading}</h2>
              <p style={{ color: "var(--ink-soft)" }}>{t.about.contactBody}</p>
              <ContactDetails />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
