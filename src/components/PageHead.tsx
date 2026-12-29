import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";

/** Page banner with a breadcrumb, used by every inner page. */
export function PageHead({ title, intro }: { title: string; intro?: string }) {
  const { t } = useLanguage();

  return (
    <section className="page-head">
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="crumbs">
            <li>
              <Link to="/">{t.nav.home}</Link>
            </li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1>{title}</h1>
        {intro && <p className="lede">{intro}</p>}
      </div>
    </section>
  );
}
