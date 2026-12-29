import type { MusicCredit } from "@/lib/music-releases";

type ReleaseCreditsProps = {
  credits: MusicCredit[];
  className?: string;
};

/**
 * Production credits set like film end titles: a semantic definition list with
 * tracked-uppercase roles and names in the display serif.
 */
export function ReleaseCredits({ credits, className }: ReleaseCreditsProps) {
  return (
    <dl className={`credits ${className ?? ""}`}>
      <div className="credits-list">
        {credits.map((credit) => (
          <div className="credit-row" key={credit.role}>
            <dt>{credit.role}</dt>
            <dd>{credit.names.join(", ")}</dd>
          </div>
        ))}
      </div>
    </dl>
  );
}
