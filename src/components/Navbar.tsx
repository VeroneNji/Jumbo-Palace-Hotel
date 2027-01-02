import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { useBooking } from "../context/BookingContext";
import { CONTACT } from "../config/site";
import { hotel } from "../config/hotel";

const NAV_ITEMS = [
  { to: "/rooms", key: "rooms" },
  { to: "/services", key: "services" },
  { to: "/gallery", key: "gallery" },
  { to: "/about", key: "about" },
  { to: "/faq", key: "faq" },
  { to: "/contact", key: "contact" },
] as const;

export function Navbar() {
  const { t, locale, setLocale } = useLanguage();
  const { openBookingModal } = useBooking();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // Close the mobile panel after any navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Gold reading-progress line at the very top of the viewport.
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(100, (doc.scrollTop / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-head">
      <div className="scroll-progress" style={{ width: `${progress}%` }} aria-hidden="true" />

      <div className="nav-top-strip">
        <div className="container nav-top-strip__inner">
          <span className="strip-text">{t.home.kicker}</span>
          <span className="strip-text">
            <a href={CONTACT.phonePrimaryHref}>{CONTACT.phonePrimary}</a>
            <span className="strip-dot" aria-hidden="true">
              &bull;
            </span>
            <a href={CONTACT.emailHref}>{CONTACT.email}</a>
          </span>
        </div>
      </div>

      <div className="navbar">
        <div className="container site-head__inner">
          <Link className="brand" to="/" aria-label={`${hotel.name} — ${t.nav.home}`}>
            <span className="brand__mark" aria-hidden="true">
              JP
            </span>
            <span>
              <span className="brand__name">{hotel.name}</span>
              <span className="brand__sub">{t.home.kicker}</span>
            </span>
          </Link>

          <nav className="nav" aria-label={t.nav.menu}>
            <ul className="nav__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink className="nav__link" to={item.to}>
                    {t.nav[item.key]}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="head-actions">
            <div className="lang" role="group" aria-label={t.nav.language}>
              <button type="button" onClick={() => setLocale("en")} aria-pressed={locale === "en"}>
                EN
              </button>
              <button type="button" onClick={() => setLocale("fr")} aria-pressed={locale === "fr"}>
                FR
              </button>
            </div>

            <button
              type="button"
              className="btn btn--gold head-book"
              onClick={() => openBookingModal()}
            >
              {t.cta.book}
            </button>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              <span className="visually-hidden">{open ? t.nav.close : t.nav.menu}</span>
            </button>
          </div>
        </div>

        {open && (
          <div className="mobile-nav" id="mobile-nav">
            <ul>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to}>{t.nav[item.key]}</NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/reviews">{t.nav.reviews}</NavLink>
              </li>
              <li>
                <a href={CONTACT.phonePrimaryHref}>
                  {t.cta.call} · {CONTACT.phonePrimary}
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
