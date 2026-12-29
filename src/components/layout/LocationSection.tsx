import { ExternalLink, MapPin } from "lucide-react";

import { MUMBAI_MAP_EMBED_URL, MUMBAI_MAP_LINK } from "@/lib/site-config";

type LocationSectionProps = {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  locationLabel?: string;
  index?: string;
};

export function LocationSection({
  id,
  eyebrow,
  heading,
  description,
  locationLabel = "Mumbai, Maharashtra, India.",
  index,
}: LocationSectionProps) {
  return (
    <section className="section wrap location-section" id={id} aria-labelledby={`${id}-heading`}>
      <div className="location-copy reveal">
        <div className="section-eyebrow-row">
          <p className="section-eyebrow">{eyebrow}</p>
          {index && (
            <span className="section-index" aria-hidden="true">
              {index}
            </span>
          )}
        </div>
        <h2 id={`${id}-heading`}>{heading}</h2>
        <p className="location-description">{description}</p>
        <p className="location-label">
          <MapPin aria-hidden="true" size={18} />
          {locationLabel}
        </p>
        <a
          className="btn btn-ghost"
          href={MUMBAI_MAP_LINK}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in Google Maps
          <ExternalLink aria-hidden="true" size={14} />
        </a>
      </div>

      <div className="location-map reveal">
        <iframe
          src={MUMBAI_MAP_EMBED_URL}
          title="Google Map showing Mumbai, Maharashtra, India"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}
