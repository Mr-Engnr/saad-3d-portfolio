import { Arrow, RotatorToggle } from "./Shared";
import { heroReviews, reviewSummary } from "../constants";
import { asset, site } from "../site";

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
          I build{" "}
          {/* Left out on phones so the line stays within two rows at 20px. */}
          <span className="hero-wide">AI systems for founders: </span>crew
          portals, live monitoring and AI agents.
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
          <img
            className="hero-portrait"
            src={asset("images/portrait-320.webp")}
            width="320"
            height="320"
            alt="Saad Safdar"
            decoding="async"
          />
          <div className="rotator-stack">
            {heroReviews.map((review, index) => (
              <figure
                className={`rotator-item${index === 0 ? " is-current" : ""}`}
                key={review.name}
                aria-hidden={index === 0 ? undefined : true}
                data-rotator-item={index}
              >
                <blockquote>
                  <p>“{review.quote}”</p>
                </blockquote>
                <figcaption>{review.name}, Fiverr client</figcaption>
              </figure>
            ))}
          </div>
          <div className="hero-reviews-foot">
            <a href="#reviews">
              {reviewSummary.average} on {reviewSummary.platform}
            </a>
            <RotatorToggle />
          </div>
        </div>
      </div>
    </section>
  );
}
