import { reviews, reviewSummary } from "../constants";
import { site } from "../site";
import { Arrow } from "./Shared";

// Three still review cards for build work, directly under the flagship.
const buildReviews = reviews.filter((review) => review.build);

function Stars({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {"★★★★★".slice(0, rating)}
    </span>
  );
}
function ReviewCard({ review }) {
  return (
    <li className="review-card">
      <Stars rating={review.rating} />
      <blockquote>
        <p>{review.quote}</p>
      </blockquote>
      <footer>
        <span className="review-name">{review.name}</span>
        <span className="review-meta">
          {review.country} · {review.gig}
        </span>
      </footer>
    </li>
  );
}
export default function Testimonials() {
  return (
    <section
      className="section section-compact testimonials"
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <div className="container">
        <div className="testimonials-heading">
          <h2 id="reviews-title">What clients say.</h2>
          <p className="review-summary">
            {reviewSummary.average} average across {reviewSummary.count}{" "}
            {reviewSummary.platform} reviews.
            {site.fiverr && (
              <>
                {" "}
                <a
                  className="text-link"
                  href={site.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View reviews on ${reviewSummary.platform} (opens in a new tab)`}
                >
                  Verified on {reviewSummary.platform}
                  <Arrow />
                </a>
              </>
            )}
          </p>
        </div>
        <ul className="review-grid">
          {buildReviews.map((review) => (
            <ReviewCard key={review.gig} review={review} />
          ))}
        </ul>
      </div>
    </section>
  );
}
