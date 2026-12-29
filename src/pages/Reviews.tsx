import { Star } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { GOOGLE_REVIEWS_URL } from "../config/site";

export function Reviews() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.reviews.title} intro={t.reviews.intro} />

      <section className="section">
        <div className="container">
          <div className="empty">
            <h2>{t.reviews.empty}</h2>
            <p className="lede">{t.reviews.emptyBody}</p>
            <a
              className="btn btn--primary"
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Star size={18} aria-hidden="true" />
              {t.reviews.googleCta}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
