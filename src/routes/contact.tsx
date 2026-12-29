import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { LocationSection } from "@/components/layout/LocationSection";
import { pageSeo } from "@/lib/seo";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  WHATSAPP_LINK,
  WHATSAPP_NUMBER,
} from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageSeo({
      title: "Contact Us | Never Ending Films",
      description:
        "Connect with Never Ending Films for projects, music and creative collaborations.",
      path: "/contact",
      image: "/shiv-mein-sama-gaya.png",
    }),
});

function ContactPage() {
  return (
    <div className="nef-page dark">
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="content">
        <PageHero
          eyebrow="Contact Never Ending Films"
          title={
            <>
              Let&apos;s Create Something <em>That Lasts</em>.
            </>
          }
          description="Have a project, collaboration idea or simply want to connect? We'd love to hear from you."
          imageSrc="/shiv-mein-sama-gaya.png"
          imageAlt="Main Shiv Ka Shiv Mere official cover artwork by Never Ending Films"
          actions={
            <>
              <a className="btn btn-primary" href="#contact-info-heading">
                Send a Message
                <ArrowUpRight aria-hidden="true" size={14} />
              </a>
              <a
                className="btn btn-ghost"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" size={15} />
                Chat With Us
              </a>
            </>
          }
        />

        <section
          className="section wrap contact-info-section"
          aria-labelledby="contact-info-heading"
        >
          <div className="section-head reveal">
            <div>
              <p className="section-eyebrow">Get In Touch</p>
              <h2 id="contact-info-heading">Let&apos;s Talk.</h2>
            </div>
            <span className="section-index" aria-hidden="true">
              01 / CONNECT
            </span>
          </div>

          <div className="contact-cards">
            <article className="contact-card reveal">
              <span className="contact-card-icon" aria-hidden="true">
                <Mail size={22} strokeWidth={1.6} />
              </span>
              <p className="contact-card-label">Email</p>
              <a className="contact-card-value" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              <p className="contact-card-help">
                Write to us directly and we&apos;ll get back to you.
              </p>
            </article>

            <article className="contact-card reveal">
              <span className="contact-card-icon" aria-hidden="true">
                <Phone size={22} strokeWidth={1.6} />
              </span>
              <p className="contact-card-label">Phone</p>
              <a className="contact-card-value" href={CONTACT_PHONE_HREF}>
                {CONTACT_PHONE_DISPLAY}
              </a>
              <p className="contact-card-help">Call us for project and collaboration enquiries.</p>
            </article>

            <article className="contact-card contact-card--whatsapp reveal">
              <span className="contact-card-icon" aria-hidden="true">
                <FaWhatsapp size={22} />
              </span>
              <p className="contact-card-label">WhatsApp</p>
              <p className="contact-card-value">Chat With Us</p>
              <p className="contact-card-help">{WHATSAPP_NUMBER}</p>
              <a
                className="btn btn-primary contact-whatsapp-btn"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" size={16} />
                Chat on WhatsApp
              </a>
            </article>
          </div>
        </section>

        <LocationSection
          id="mumbai"
          eyebrow="Visit Us"
          index="03 / MUMBAI"
          heading="Find Us in Mumbai"
          description="Never Ending Films is based in Mumbai, Maharashtra, India, creating stories for audiences everywhere."
          locationLabel="Mumbai, Maharashtra, India."
        />

        <section className="section wrap page-cta-section" aria-labelledby="contact-cta-heading">
          <div className="page-cta reveal">
            <p className="section-eyebrow">Let&apos;s Connect</p>
            <h2 id="contact-cta-heading">Your Next Story Starts Here.</h2>
            <div className="page-cta-actions">
              <a
                className="btn btn-primary"
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" size={16} />
                WhatsApp Us
              </a>
              <Link className="btn btn-ghost" to="/" hash="latest">
                Explore Our Music
                <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
