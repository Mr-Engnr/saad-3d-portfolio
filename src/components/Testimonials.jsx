import { reviewCards, reviewSummary } from "../constants";
import { site } from "../site";
import { Arrow, RotatorToggle } from "./Shared";

// Three cards directly under the flagship. Each card stacks its reviews in one
// grid cell, and src/rotator.js moves all three to their next review together
// (one rotation, one pause button). Without JS the first set stays.
function Review({ review, index }) {
  return (
    <div
      className={`rotator-item review${index === 0 ? " is-current" : ""}`}
      aria-hidden={index === 0 ? undefined : true}
      data-rotator-item={index}
    >
      <span className="stars" role="img" aria-label="5 out of 5 stars">
        ★★★★★
      </span>
      <blockquote>
        <p>{review.quote}</p>
      </blockquote>
      <footer>
        <span className="review-name">{review.name}</span>
        <span className="review-meta">
          {[review.country, review.gig].filter(Boolean).join(" · ")}
        </span>
      </footer>
    </div>
  );
}
export default function Testimonials() {
  return (
    <section
      className="section section-compact testimonials"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="container" data-rotator>
        <div className="testimonials-heading">
          <h2 id="reviews-title">What clients say.</h2>
          <div className="review-summary">
            <p>
              {reviewSummary.average} on {reviewSummary.platform}.{" "}
              <a
                className="text-link"
                href={site.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verified on ${reviewSummary.platform}: view reviews (opens in a new tab)`}
              >
                Verified on {reviewSummary.platform}
                <Arrow />
              </a>
            </p>
            <RotatorToggle />
          </div>
        </div>
        <ul className="review-grid">
          {reviewCards.map((card) => (
            <li className="review-card rotator-stack" key={card[0].quote}>
              {card.map((review, index) => (
                <Review review={review} index={index} key={review.quote} />
              ))}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
