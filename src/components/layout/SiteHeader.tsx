import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

/**
 * Sticky site header: brand monogram + wordmark, anchor nav, primary CTA.
 * Below 960px the nav collapses into a full-screen menu (aria-expanded,
 * Escape-to-close, body scroll lock, focus returned to the toggle).
 */

const NAV_ITEMS = [
  { href: "#latest", label: "Latest release", index: "01" },
  { href: "#previous", label: "Previous releases", index: "02" },
  { href: "#listen", label: "Listen", index: "03" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      toggleRef.current?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
        <div className="wrap header-inner">
          <Link className="brand" to="/" aria-label="Never Ending Films — home">
            <img
              className="brand-logo"
              src="/logo.png"
              alt=""
              width={60}
              height={40}
              decoding="async"
            />
            <span className="brand-word">
              Never Ending <em>Films</em>
            </span>
          </Link>

          <nav className="header-nav" aria-label="Sections">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a className="btn btn-primary" href="#listen">
              Listen now
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu-top">
            <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
              <img
                className="brand-logo"
                src="/logo.png"
                alt=""
                width={60}
                height={40}
                decoding="async"
              />
              <span className="brand-word">
                Never Ending <em>Films</em>
              </span>
            </Link>
            <button
              ref={closeRef}
              type="button"
              className="menu-toggle"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <ul className="mobile-menu-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setMenuOpen(false)}>
                  <span className="menu-index" aria-hidden="true">
                    {item.index}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-menu-foot">
            <a className="btn btn-primary" href="#listen" onClick={() => setMenuOpen(false)}>
              Listen now
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
            <p>Stories that stay. Films that inspire.</p>
          </div>
        </div>
      )}
    </>
  );
}
