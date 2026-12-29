import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { FAQAccordion } from "../components/FAQAccordion";
import { faqsData } from "../config/hotel";
import { CONTACT } from "../config/site";

export function FAQ() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.faq.title} intro={t.faq.intro} />

      <section className="section">
        <div className="container">
          <FAQAccordion items={faqsData} />

          <div className="empty">
            <h2>{t.faq.moreHeading}</h2>
            <p className="lede">{t.faq.moreBody}</p>
            <div className="actions-row" style={{ justifyContent: "center" }}>
              <a className="btn btn--primary" href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer">
                {t.cta.whatsapp}
              </a>
              <a className="btn btn--outline" href={CONTACT.phonePrimaryHref}>
                {t.cta.call} {CONTACT.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
