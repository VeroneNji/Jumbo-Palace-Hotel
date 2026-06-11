import React, { useState, useMemo } from "react";
import { Search, ChevronDown, HelpCircle } from "lucide-react";
import { FAQItem } from "../types";
import "./FAQAccordion.css";

interface FAQAccordionProps {
  faqs: FAQItem[];
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ faqs }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const categories = [
    { value: "all", label: "Show All" },
    { value: "booking", label: "Booking" },
    { value: "rooms", label: "Rooms" },
    { value: "facilities", label: "Facilities" },
    { value: "location", label: "Location" }
  ];

  const handleToggle = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Memoized search list filter logic
  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesSearch =
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        selectedCategory === "all" || faq.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [faqs, searchQuery, selectedCategory]);

  return (
    <div className="faq-accord-wrapper">
      {/* Search Input Box Frame */}
      <div className="faq-search-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search questions (e.g. generator, checkout, suite...)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="faq-search-input"
          aria-label="Search FAQs"
        />
        {searchQuery && (
          <button className="clear-search-btn" onClick={() => setSearchQuery("")}>
            Clear
          </button>
        )}
      </div>

      {/* Tabs navigation filters */}
      <div className="faq-tabs-list">
        {categories.map((cat) => (
          <button
            key={cat.value}
            className={`faq-tab-btn ${selectedCategory === cat.value ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* FAQs lists */}
      {filteredFaqs.length > 0 ? (
        <div className="faqs-list-stack">
          {filteredFaqs.map((faq) => {
            const isOpen = !!openIds[faq.id];
            return (
              <div
                key={faq.id}
                className={`faq-item-card ${isOpen ? "open" : ""}`}
                onClick={() => handleToggle(faq.id)}
              >
                <div className="faq-header-bar">
                  <div className="faq-question-combo">
                    <HelpCircle size={18} className="question-mark" />
                    <h3 className="faq-question-text">{faq.question}</h3>
                  </div>
                  <button className="faq-dropdown-trigger" aria-label="Expand details">
                    <ChevronDown size={18} className="chevron" />
                  </button>
                </div>

                <div className="faq-answer-collapsible">
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="faq-no-results">
          <p>No answers matched your query. Please try searching other words or reach out to our desk.</p>
        </div>
      )}
    </div>
  );
};
