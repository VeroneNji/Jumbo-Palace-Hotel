import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ServiceCard } from "../components/ServiceCard";
import { servicesData } from "../config/hotel";
import { PREVIEW_SHOW_UNCONFIRMED } from "../config/site";

export function Services() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.services.title} intro={t.services.intro} />

      <section className="section">
        <div className="container stack">
          {PREVIEW_SHOW_UNCONFIRMED ? (
            <>
              <p className="notice notice--warn">{t.services.pendingNote}</p>
              <div className="grid grid--3">
                {servicesData.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </>
          ) : (
            <p className="notice">{t.services.publicNote}</p>
          )}
        </div>
      </section>
    </>
  );
}
