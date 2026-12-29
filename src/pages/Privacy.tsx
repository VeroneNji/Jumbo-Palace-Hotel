import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ContactDetails } from "../components/ContactDetails";

export function Privacy() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.privacy.title} />

      <section className="section">
        <div className="container prose">
          <p>{t.privacy.body1}</p>
          <p>{t.privacy.body2}</p>
          <p>{t.privacy.body3}</p>

          <h2>{t.privacy.contactHeading}</h2>
          <p>{t.privacy.contactBody}</p>
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
