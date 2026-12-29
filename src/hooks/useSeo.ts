import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { ROUTE_META } from "../config/seo";
import { SITE_NAME, SITE_URL, OG_IMAGE } from "../config/site";

function setMeta(keyAttr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${keyAttr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(keyAttr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = href;
}

/** Keeps the document title, description, canonical and social tags in step. */
export function useSeo(): void {
  const { pathname } = useLocation();
  const { locale } = useLanguage();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? ROUTE_META["/404"];
    const title = meta.title[locale];
    const description = meta.description[locale];
    const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

    document.title = title;
    setMeta("name", "description", description);
    setCanonical(canonical);

    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", `${SITE_URL}${OG_IMAGE}`);
    setMeta("property", "og:locale", locale === "fr" ? "fr_FR" : "en_GB");

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", `${SITE_URL}${OG_IMAGE}`);
  }, [pathname, locale]);
}
