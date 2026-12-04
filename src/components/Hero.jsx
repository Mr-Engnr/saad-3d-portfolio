import { Arrow } from "./Shared";
import { reviews, reviewSummary } from "../constants";
import { site, asset } from "../site";

// Centred hero: eyebrow, headline, subline, CTA row, trust line. Kept short so
// the flagship title and the top of its laptop show in the first screen at
// 1440x900 and 1366x768. The soft glow behind the headline is the page's only
// gradient (.hero::before).
const heroReview = reviews.find((review) => review.short);

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <p className="eyebrow hero-eyebrow">
          Computer engineer <span aria-hidden="true">·</span> AI & Automation
        </p>
        <h1 id="hero-title">
          AI that runs your <span>repeat work.</span>
        </h1>
        <p className="hero-description">
          I design, build and ship AI systems for founders and small businesses:
          crew portals, live monitoring, agents and voice.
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
        <div className="hero-trust">
          <a className="hero-proof" href="#reviews">
            <img
              className="hero-portrait"
              src={asset("images/portrait-320.webp")}
              width="320"
              height="320"
              alt=""
              decoding="async"
            />
            {reviewSummary.average} from {reviewSummary.count}{" "}
            {reviewSummary.platform} reviews
          </a>
          <span className="hero-trust-dot" aria-hidden="true">
            ·
          </span>
          <p className="hero-quote">
            <q>{heroReview.short}</q>{" "}
            <span className="hero-quote-by">{heroReview.name}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
