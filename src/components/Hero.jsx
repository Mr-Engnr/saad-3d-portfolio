import { Arrow } from "./Shared";
import { heroReviews, reviewSummary } from "../constants";
import { site } from "../site";

// The hero fills the first screen alone: headline, subline, two actions and
// one review. The reviews share one grid cell, so the block keeps the height of
// the longest one; src/rotator.js swaps them. Without it the first one stays.
export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <h1 id="hero-title">
          AI that runs your <span>repeat work.</span>
        </h1>
        <p className="hero-description">
          I build AI systems for founders: crew portals, live monitoring and AI
          agents.
        </p>
        <div className="hero-ctas">
          <a
            className="button button-primary"
            href={site.calendly}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a call (opens in a new tab)"
          >
            Book a call
            <Arrow />
          </a>
          <a
            className="hero-text-link"
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View resume PDF (opens in a new tab)"
          >
            Resume <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div
          className="hero-reviews"
          role="group"
          aria-label={`Reviews from ${reviewSummary.platform}`}
          data-rotator
        >
          <div className="rotator-stack">
            {heroReviews.map((review, index) => (
              <figure
                className={`rotator-item${index === 0 ? " is-current" : ""}`}
                key={review.name}
                aria-hidden={index === 0 ? undefined : true}
                data-rotator-item
              >
                <blockquote>
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption>{review.name}</figcaption>
              </figure>
            ))}
          </div>
          <div className="hero-reviews-foot">
            <a href="#reviews">
              {reviewSummary.average} on {reviewSummary.platform}
            </a>
            <button
              className="rotator-toggle"
              type="button"
              aria-label="Pause reviews"
              data-rotator-toggle
              hidden
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true" focusable="false">
                <path className="icon-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
                <path className="icon-play" d="M8 5l11 7-11 7z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
