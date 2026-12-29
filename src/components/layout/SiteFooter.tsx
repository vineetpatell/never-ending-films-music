import { Link } from "@tanstack/react-router";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import {
  BRAND_DESCRIPTION,
  BRAND_TAGLINE,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  NEVER_ENDING_FILMS_URL,
  NEVER_ENDING_SERVICES_URL,
  OFFICIAL_ADDRESS,
  WHATSAPP_LINK,
} from "@/lib/site-config";

const EXPLORE_LINKS = [
  { label: "Home", to: "/" },
  { label: "Music / Releases", to: "/", hash: "latest" },
  { label: "About Us", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="site-footer" id="listen">
      <div className="wrap">
        <div className="footer-inner footer-grid">
          <div className="footer-brand">
            <Link className="brand" to="/" aria-label="Never Ending Films — home">
              <img
                className="brand-logo"
                src="/logo.png"
                alt=""
                width={66}
                height={44}
                decoding="async"
              />
              <span className="brand-word">
                Never Ending <em>Films</em>
              </span>
            </Link>
            <p className="footer-brand-name">NEVER ENDING FILMS</p>
            <p className="footer-tagline">{BRAND_TAGLINE}</p>
            <p className="footer-description">{BRAND_DESCRIPTION}</p>
            <div className="footer-address">
              <span className="footer-address-icon" aria-hidden="true">
                <MapPin size={16} />
              </span>
              <span className="footer-address-text">{OFFICIAL_ADDRESS}</span>
            </div>
          </div>

          <nav aria-labelledby="footer-explore-title">
            <h2 className="footer-col-title" id="footer-explore-title">
              Explore
            </h2>
            <ul className="footer-links">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} {...("hash" in link ? { hash: link.hash } : {})}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-companies-title">
            <h2 className="footer-col-title" id="footer-companies-title">
              Our Companies
            </h2>
            <ul className="footer-companies">
              <li>
                <a
                  href={NEVER_ENDING_FILMS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Never Ending Films website (opens in a new tab)"
                >
                  <span>NEVER ENDING FILMS</span>
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              </li>
              <li>
                <a
                  href={NEVER_ENDING_SERVICES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Never Ending Services website (opens in a new tab)"
                >
                  <span>NEVER ENDING SERVICES</span>
                  <ExternalLink aria-hidden="true" size={14} />
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="footer-col-title" id="footer-connect-title">
              Connect
            </h2>
            <ul className="footer-contact" aria-labelledby="footer-connect-title">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  <Mail aria-hidden="true" size={15} />
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF}>
                  <Phone aria-hidden="true" size={15} />
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">
                  <FaWhatsapp aria-hidden="true" size={16} />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Never Ending Films. All Rights Reserved.</p>
          <p>Film · Music · Stories</p>
        </div>
      </div>
    </footer>
  );
}
