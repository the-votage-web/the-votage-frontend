import Image from "next/image";

import { RecalibrateSummitCta } from "./recalibrate-summit-cta";

export function CompassRose() {
  const ticks = Array.from({ length: 120 }, (_, i) => i);

  return (
    <svg className="rls-compass" viewBox="0 0 720 720" aria-hidden="true" focusable="false">
      <defs>
        <path
          id="rls-compass-ring-outer"
          d="M 360,360 m -262,0 a 262,262 0 1,1 524,0 a 262,262 0 1,1 -524,0"
        />
        <path
          id="rls-compass-ring-inner"
          d="M 360,360 m -176,0 a 176,176 0 1,1 352,0 a 176,176 0 1,1 -352,0"
        />
      </defs>

      <g className="rls-compass__rings">
        <circle cx="360" cy="360" r="330" />
        <circle cx="360" cy="360" r="286" />
        <circle cx="360" cy="360" r="238" />
        <circle cx="360" cy="360" r="150" />
        <circle cx="360" cy="360" r="96" />
      </g>

      <g className="rls-compass__ticks">
        {ticks.map((i) => {
          const major = i % 10 === 0;
          const mid = i % 5 === 0;
          return (
            <line
              key={i}
              x1="360"
              y1={major ? 44 : mid ? 52 : 58}
              x2="360"
              y2="74"
              transform={`rotate(${i * 3} 360 360)`}
              strokeWidth={major ? 2.4 : 1.2}
            />
          );
        })}
      </g>

      <text className="rls-compass__text rls-compass__text--outer">
        <textPath href="#rls-compass-ring-outer" startOffset="0">
          FAITH · FAMILY · FINANCES · FRIENDS · FITNESS · FIELD · FAITH · FAMILY · FINANCES ·
          FRIENDS · FITNESS · FIELD ·
        </textPath>
      </text>
      <text className="rls-compass__text rls-compass__text--inner">
        <textPath href="#rls-compass-ring-inner" startOffset="0">
          RECALIBRATE · LEADERSHIP · SUMMIT · 2027 · RECALIBRATE · LEADERSHIP · SUMMIT · 2027 ·
        </textPath>
      </text>

      <g className="rls-compass__star">
        <polygon className="rls-compass__star-light" points="360,92 386,336 360,360" />
        <polygon className="rls-compass__star-dark" points="360,92 334,336 360,360" />
        <polygon className="rls-compass__star-light" points="360,628 386,384 360,360" />
        <polygon className="rls-compass__star-dark" points="360,628 334,384 360,360" />
        <polygon className="rls-compass__star-light" points="628,360 384,386 360,360" />
        <polygon className="rls-compass__star-dark" points="628,360 384,334 360,360" />
        <polygon className="rls-compass__star-light" points="92,360 336,386 360,360" />
        <polygon className="rls-compass__star-dark" points="92,360 336,334 360,360" />

        <g transform="rotate(45 360 360)">
          <polygon className="rls-compass__star-light" points="360,188 380,344 360,360" />
          <polygon className="rls-compass__star-dark" points="360,188 340,344 360,360" />
          <polygon className="rls-compass__star-light" points="360,532 380,376 360,360" />
          <polygon className="rls-compass__star-dark" points="360,532 340,376 360,360" />
        </g>
        <g transform="rotate(135 360 360)">
          <polygon className="rls-compass__star-light" points="360,188 380,344 360,360" />
          <polygon className="rls-compass__star-dark" points="360,188 340,344 360,360" />
          <polygon className="rls-compass__star-light" points="360,532 380,376 360,360" />
          <polygon className="rls-compass__star-dark" points="360,532 340,376 360,360" />
        </g>

        <circle cx="360" cy="360" r="26" />
      </g>
    </svg>
  );
}

export function RecalibrateSummitHero() {
  return (
    <header className="rls-hero">
      <div className="rls-hero__grid" aria-hidden="true" />
      <CompassRose />

      <div className="rls-hero__inner">
        <p className="rls-hero__topline">
          <span className="rls-hero__brand">The Votage</span>
          <span className="rls-hero__rule" aria-hidden="true" />
          <span className="rls-hero__forum">The Executive Forum</span>
        </p>

        <div className="rls-hero__badge">
          <Image
            className="rls-hero__badge-img"
            src="/img/logo.png"
            alt="The Votage"
            width={112}
            height={112}
            priority
          />
        </div>

        <div className="rls-hero__headline">
          <h1 className="rls-hero__title">Recalibrate</h1>
          <p className="rls-hero__subtitle">Leadership Summit</p>
        </div>

        <div className="rls-hero__tagline">
          <span className="rls-chip rls-chip--lime" aria-hidden="true" />
          <p className="rls-hero__pitch">Building a vision that last</p>
          <span className="rls-chip rls-chip--sky" aria-hidden="true" />
          <span className="rls-chip rls-chip--orange" aria-hidden="true" />
        </div>

        <div className="rls-hero__actions">
          <RecalibrateSummitCta />
        </div>
      </div>
    </header>
  );
}
