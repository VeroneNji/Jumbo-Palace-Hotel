import { useLanguage } from "../i18n/LanguageContext";
import { PageHead } from "../components/PageHead";
import { ServiceCard } from "../components/ServiceCard";
import { servicesData } from "../config/hotel";

export function Services() {
  const { t } = useLanguage();

  return (
    <>
      <PageHead title={t.services.title} intro={t.services.intro} />

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
