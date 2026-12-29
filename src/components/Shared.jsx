import { site } from "../site";
import { reviewSummary } from "../constants";

export function Arrow({ diagonal = true }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={diagonal ? "M7 17 17 7M7 7h10v10" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}
export function ExternalLink({ href, children, className = "", label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-link ${className}`}
      aria-label={`${label || (typeof children === "string" ? children : "Visit website")} (opens in a new tab)`}
    >
      {children}
      <Arrow />
    </a>
  );
}
export function SocialLinks({ resume = false }) {
  return (
    <div className="social-links">
      <ExternalLink href={site.github}>GitHub</ExternalLink>
      {site.linkedin && (
        <ExternalLink href={site.linkedin}>LinkedIn</ExternalLink>
      )}
      {site.fiverr && <ExternalLink href={site.fiverr}>Fiverr</ExternalLink>}
      {resume && <ExternalLink href={site.resume}>Resume</ExternalLink>}
    </div>
  );
}
// `label` is the short eyebrow text ("07 / About"); it defaults to the title.
export function SectionHeading({ number, title, label, children, id }) {
  return (
    <header className="section-heading">
      <p className="eyebrow">
        <span>{number}</span> / {label || title}
      </p>
      <h2 id={id}>{title}</h2>
      {children && <p className="section-intro">{children}</p>}
    </header>
  );
}
// The Fiverr rating, linked to the public profile. The stars are drawn as text,
// so the words carry the meaning for screen readers.
export function Rating() {
  return (
    <a
      className="rating"
      href={site.fiverr}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${reviewSummary.average} rating on ${reviewSummary.platform} (opens in a new tab)`}
    >
      <span className="stars" aria-hidden="true">
        ★★★★★
      </span>
      <span className="rating-text">
        {reviewSummary.average} rating on {reviewSummary.platform}
      </span>
    </a>
  );
}
// Pause / play for rotating reviews. src/rotator.js reveals it, so it never
// shows where nothing rotates (no JS, reduced motion).
export function RotatorToggle() {
  return (
    <button
      className="rotator-toggle"
      type="button"
      aria-label="Pause reviews"
      data-rotator-toggle
      hidden
    >
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path className="icon-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
        <path className="icon-play" d="M8 5l11 7-11 7z" />
      </svg>
    </button>
  );
}
