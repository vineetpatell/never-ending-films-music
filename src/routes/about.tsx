import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpen,
  Clapperboard,
  ExternalLink,
  Film,
  Lightbulb,
  MapPin,
  Music2,
  Sparkles,
  Users,
  Video,
} from "lucide-react";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageHero } from "@/components/layout/PageHero";
import { LocationSection } from "@/components/layout/LocationSection";
import { pageSeo } from "@/lib/seo";
import {
  BRAND_TAGLINE,
  NEVER_ENDING_FILMS_URL,
  NEVER_ENDING_SERVICES_URL,
  OFFICIAL_ADDRESS,
} from "@/lib/site-config";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    pageSeo({
      title: "About Us | Never Ending Films",
      description:
        "Discover Never Ending Films, a creative identity focused on music, films and cinematic storytelling.",
      path: "/about",
    }),
});

const philosophyCards = [
  {
    number: "01",
    title: "STORYTELLING",
    description: "Every project starts with a story worth telling.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "CREATIVITY",
    description:
      "We combine imagination, experimentation and creative vision to build meaningful experiences.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "COLLABORATION",
    description: "Great stories are created when creative minds come together.",
    icon: Users,
  },
] as const;

const capabilities = [
  {
    title: "Music & Audio Releases",
    description:
      "Original music, singles and audio releases shaped for listeners across every platform.",
    icon: Music2,
  },
  {
    title: "Film Production",
    description: "Story-led film production with a focus on craft, atmosphere and emotion.",
    icon: Clapperboard,
  },
  {
    title: "Cinematic Visual Storytelling",
    description: "Visual narratives built frame by frame to carry feeling, mood and meaning.",
    icon: Film,
  },
  {
    title: "Creative Video Production",
    description: "Concept-driven video production for ideas that deserve a distinct visual voice.",
    icon: Video,
  },
  {
    title: "Original Content",
    description:
      "Fresh, original stories and creative formats developed from first idea to final frame.",
    icon: Sparkles,
  },
] as const;

function AboutPage() {
  return (
    <div className="nef-page dark">
      <a className="skip-link" href="#content">
        Skip to content
      </a>

      <SiteHeader />

      <main id="content">
        <PageHero
          eyebrow="About Never Ending Films"
          title={<>{BRAND_TAGLINE}</>}
          description="Every story begins with an idea. Every frame carries an emotion. At Never Ending Films, we bring imagination to life through music, cinema and visual storytelling."
          imageSrc="/naya-saal-naya-bawaal.png"
          imageAlt="Naya Saal Naya Bawaal official cover artwork by Never Ending Films"
          actions={
            <>
              <Link className="btn btn-primary" to="/" hash="latest">
                Explore Our Music
                <ArrowUpRight aria-hidden="true" size={14} />
              </Link>
              <Link className="btn btn-ghost" to="/contact">
                Get In Touch
              </Link>
            </>
          }
        />

        <section className="section wrap about-story" aria-labelledby="who-we-are-heading">
          <div className="section-head reveal">
            <div>
              <p className="section-eyebrow">Who We Are</p>
              <h2 id="who-we-are-heading">More Than Just Stories.</h2>
            </div>
            <span className="section-index" aria-hidden="true">
              01 / ABOUT
            </span>
          </div>

          <div className="story-grid">
            <div className="story-lead reveal">
              <p>
                Never Ending Films is a creative film and entertainment production identity focused
                on bringing meaningful stories to life.
              </p>
            </div>
            <div className="story-copy reveal">
              <p>
                From music releases and visual storytelling to cinematic productions, our approach
                is driven by creativity, collaboration and attention to detail.
              </p>
              <p>
                We believe that powerful stories do more than entertain. They connect people, create
                emotions and leave memories that continue long after the screen fades.
              </p>
            </div>
          </div>
        </section>

        <section className="section wrap philosophy-section" aria-labelledby="philosophy-heading">
          <div className="section-head reveal">
            <div>
              <p className="section-eyebrow">What Guides Us</p>
              <h2 id="philosophy-heading">Our Creative Philosophy</h2>
            </div>
            <span className="section-index" aria-hidden="true">
              02 / PHILOSOPHY
            </span>
          </div>

          <div className="philosophy-grid">
            {philosophyCards.map((card) => {
              const Icon = card.icon;
              return (
                <article className="philosophy-card reveal" key={card.title}>
                  <div className="philosophy-card-top">
                    <span className="philosophy-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <span className="philosophy-number" aria-hidden="true">
                      {card.number}
                    </span>
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section wrap create-section" aria-labelledby="what-we-create-heading">
          <div className="section-head reveal">
            <div>
              <p className="section-eyebrow">Our Canvas</p>
              <h2 id="what-we-create-heading">What We Create</h2>
            </div>
            <span className="section-index" aria-hidden="true">
              03 / CAPABILITIES
            </span>
          </div>

          <div className="create-grid">
            {capabilities.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="create-card reveal" key={item.title}>
                  <span className="create-icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.5} />
                  </span>
                  <div>
                    <span className="create-index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="section wrap ecosystem-section" aria-labelledby="ecosystem-heading">
          <div className="section-head reveal">
            <div>
              <p className="section-eyebrow">Our Brand Ecosystem</p>
              <h2 id="ecosystem-heading">One Vision. Two Identities.</h2>
            </div>
            <span className="section-index" aria-hidden="true">
              04 / ECOSYSTEM
            </span>
          </div>

          <p className="ecosystem-intro reveal">
            Never Ending Films is our creative production identity. Never Ending Services is our
            digital and business solutions identity. Together they cover storytelling and the
            technology that helps ideas grow.
          </p>

          <div className="ecosystem-grid">
            <article className="ecosystem-card ecosystem-card--films reveal">
              <p className="ecosystem-kicker">Creative Production</p>
              <h3>NEVER ENDING FILMS</h3>
              <p>Creative storytelling, films, music and visual experiences.</p>
              <a
                href={NEVER_ENDING_FILMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Never Ending Films website (opens in a new tab)"
              >
                Visit Never Ending Films
                <ExternalLink aria-hidden="true" size={15} />
              </a>
            </article>

            <article className="ecosystem-card reveal">
              <p className="ecosystem-kicker">Digital Solutions</p>
              <h3>NEVER ENDING SERVICES</h3>
              <p>Digital solutions, technology, branding and business growth.</p>
              <a
                href={NEVER_ENDING_SERVICES_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Never Ending Services website (opens in a new tab)"
              >
                Visit Never Ending Services
                <ExternalLink aria-hidden="true" size={15} />
              </a>
            </article>
          </div>
        </section>

        <LocationSection
          id="mumbai"
          eyebrow="Our Location"
          index="05 / MUMBAI"
          heading="Based in Mumbai. Connected Everywhere."
          description="Never Ending Films is based in Mumbai, India, creating stories for audiences everywhere."
        />

        <div className="official-address reveal">
          <span className="official-address-icon" aria-hidden="true">
            <MapPin size={18} />
          </span>
          <span className="official-address-text">{OFFICIAL_ADDRESS}</span>
        </div>

        <section className="section wrap page-cta-section" aria-labelledby="about-cta-heading">
          <div className="page-cta reveal">
            <p className="section-eyebrow">Let&apos;s Begin</p>
            <h2 id="about-cta-heading">Every Great Story Starts Somewhere.</h2>
            <p>Have an idea, a story or a creative project in mind? Let&apos;s bring it to life.</p>
            <Link className="btn btn-primary" to="/contact">
              Let&apos;s Connect
              <ArrowUpRight aria-hidden="true" size={14} />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
