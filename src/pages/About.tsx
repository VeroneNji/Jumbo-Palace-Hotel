import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ContactDetails } from "../components/ContactDetails";
import { hotel } from "../config/hotel";

export function About() {
  const { t, pick } = useLanguage();

  return (
    <>
      <PageHead title={t.about.title} intro={t.about.intro} />

      <section className="section">
        <div className="container two-col">
          <div className="prose">
            <p className="eyebrow">{t.about.historyHeading}</p>
            <p>{t.about.historyP1}</p>
            <p>{t.about.historyP2}</p>
            <p>{t.about.historyP3}</p>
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

      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{pick(hotel.tagline)}</p>
            <h2>{t.about.milestonesHeading}</h2>
            <p className="lede">{t.about.milestonesIntro}</p>
          </div>
          <ol className="timeline">
            {t.about.milestones.map((item) => (
              <li key={item.year}>
                <span className="timeline__year">{item.year}</span>
                <div className="timeline__body">
                  <h3>{item.title}</h3>
                  <p style={{ margin: 0, color: "var(--ink-soft)" }}>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            <article className="card">
              <div className="card__body">
                <h3 className="card__title">{t.about.missionHeading}</h3>
                <p style={{ margin: 0, color: "var(--ink-soft)" }}>{t.about.mission}</p>
              </div>
            </article>
            <article className="card">
              <div className="card__body">
                <h3 className="card__title">{t.about.visionHeading}</h3>
                <p style={{ margin: 0, color: "var(--ink-soft)" }}>{t.about.vision}</p>
              </div>
            </article>
            <article className="card">
              <div className="card__body">
                <h3 className="card__title">{t.about.philosophyHeading}</h3>
                <p style={{ margin: 0, color: "var(--ink-soft)" }}>{t.about.philosophy}</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <h2>{t.about.valuesHeading}</h2>
          </div>
          <div className="grid grid--3">
            {t.about.values.map((value) => (
              <article className="card" key={value.title}>
                <div className="card__body">
                  <h3 className="card__title">{value.title}</h3>
                  <p style={{ margin: 0, color: "var(--ink-soft)" }}>{value.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
