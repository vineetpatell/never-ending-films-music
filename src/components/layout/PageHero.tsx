import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  imageSrc: string;
  imageAlt: string;
  actions?: ReactNode;
  className?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  actions,
  className,
}: PageHeroProps) {
  return (
    <section className={`page-hero wrap ${className ?? ""}`} aria-labelledby="page-hero-title">
      <div className="page-hero-copy">
        <p className="hero-eyebrow" data-enter style={{ "--enter-delay": "60ms" } as never}>
          <span className="hero-dot" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1
          className="page-hero-title"
          id="page-hero-title"
          data-enter
          style={{ "--enter-delay": "150ms" } as never}
        >
          {title}
        </h1>
        <p
          className="page-hero-description"
          data-enter
          style={{ "--enter-delay": "280ms" } as never}
        >
          {description}
        </p>
        {actions && (
          <div className="hero-actions" data-enter style={{ "--enter-delay": "400ms" } as never}>
            {actions}
          </div>
        )}
      </div>

      <div className="page-hero-visual" data-enter style={{ "--enter-delay": "240ms" } as never}>
        <div className="page-hero-frame">
          <img
            src={imageSrc}
            alt={imageAlt}
            width={1254}
            height={1254}
            sizes="(max-width: 960px) 86vw, 420px"
            decoding="async"
            fetchPriority="high"
          />
        </div>
        <span className="page-hero-glow" aria-hidden="true" />
      </div>
    </section>
  );
}
