import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { FaqItem } from "../types";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const { pick } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div className="accordion__item" key={item.id}>
            <h3 style={{ margin: 0 }}>
              <button
                type="button"
                className="accordion__q"
                aria-expanded={isOpen}
                aria-controls={`${item.id}-answer`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
              >
                <span>{pick(item.question)}</span>
                {isOpen ? (
                  <ChevronUp size={18} aria-hidden="true" style={{ flex: "none" }} />
                ) : (
                  <ChevronDown size={18} aria-hidden="true" style={{ flex: "none" }} />
                )}
              </button>
            </h3>
            {isOpen && (
              <p className="accordion__a" id={`${item.id}-answer`}>
                {pick(item.answer)}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
