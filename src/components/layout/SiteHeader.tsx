import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

/**
 * Sticky site header: brand monogram + wordmark, navigation, primary CTA.
 * Below 960px the nav collapses into a full-screen menu (aria-expanded,
 * Escape-to-close, body scroll lock, focus returned to the toggle).
 */

const NAV_ITEMS = [
  { label: "Latest release", index: "01", to: "/", hash: "latest" },
  { label: "Previous releases", index: "02", to: "/", hash: "previous" },
  { label: "Listen", index: "03", to: "/", hash: "listen" },
  { label: "About Us", index: "04", to: "/about", page: true },
  { label: "Contact", index: "05", to: "/contact", page: true },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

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

          <nav className="header-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const active = "page" in item && pathname === item.to;
              return (
                <Link
                  key={item.label}
                  className="nav-link"
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  data-active={active ? "true" : "false"}
                  {...("hash" in item ? { hash: item.hash } : {})}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link className="btn btn-primary" to="/" hash="listen">
              Listen now
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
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
            {NAV_ITEMS.map((item) => {
              const active = "page" in item && pathname === item.to;
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    {...("hash" in item ? { hash: item.hash } : {})}
                  >
                    <span className="menu-index" aria-hidden="true">
                      {item.index}
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mobile-menu-foot">
            <Link
              className="btn btn-primary"
              to="/"
              hash="listen"
              onClick={() => setMenuOpen(false)}
            >
              Listen now
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
            <p>You believe in us. We believe in you. Together, we create magic.</p>
          </div>
        </div>
      )}
    </>
  );
}
