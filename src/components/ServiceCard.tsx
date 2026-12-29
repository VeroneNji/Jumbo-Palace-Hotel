import { Car, Coffee, ConciergeBell, Utensils, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { PREVIEW_SHOW_UNCONFIRMED } from "../config/site";
import type { Service } from "../types";

const ICONS: Record<string, LucideIcon> = { Utensils, Coffee, Car, Zap, ConciergeBell };

export function ServiceCard({ service }: { service: Service }) {
  const { pick } = useLanguage();
  const Icon = ICONS[service.icon] ?? Utensils;

  return (
    <article className="card">
      <div className="media media--wide">
        <img src={service.image} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="card__body">
        <h3 className="card__title" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <Icon size={18} aria-hidden="true" style={{ color: "var(--primary)", flex: "none" }} />
          {pick(service.title)}
        </h3>
        <p style={{ color: "var(--ink-soft)", marginBottom: 0 }}>{pick(service.description)}</p>
        {PREVIEW_SHOW_UNCONFIRMED && service.hours && (
          <p className="pill" style={{ marginTop: "0.85rem" }}>
            {pick(service.hours)}
          </p>
        )}
      </div>
    </article>
  );
}
