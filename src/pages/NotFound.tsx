import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

export function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="section">
      <div className="container">
        <div className="empty">
          <p className="eyebrow">404</p>
          <h1>{t.notFound.title}</h1>
          <p className="lede">{t.notFound.body}</p>
          <Link className="btn btn--primary" to="/">
            {t.notFound.cta}
          </Link>
        </div>
      </div>
    </section>
  );
}
