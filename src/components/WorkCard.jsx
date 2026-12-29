import { ExternalLink } from "./Shared";

// Native disclosure for everything beyond a card's one line. Same summary
// treatment as the flagship section: no default marker, a label that
// swaps on open, and a chevron that turns. Works without JavaScript.
export function ReadMore({ name, children, className = "" }) {
  return (
    <details className={`read-more ${className}`}>
      <summary>
        <span className="label-closed">Read more</span>
        <span className="label-open">Show less</span>
        <span className="visually-hidden">: {name}</span>
        <svg
          className="case-chevron"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="read-more-body">{children}</div>
    </details>
  );
}

// The technical row at the end of a Read more: the stack in one line per entry
// and a diagram (children). The text above it stays plain English, max 40 words.
export function ForEngineers({ stack, rows = false, children }) {
  return (
    <div className="for-engineers">
      <h4>For engineers</h4>
      <ul
        className={`for-engineers-stack${rows ? " for-engineers-rows" : ""}`}
        aria-label="Stack"
      >
        {stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {children}
    </div>
  );
}

// Visual-first project card: one visual, a one-line outcome, at most three
// chips and a link. Everything else goes into Read more (children). The
// visible text outside the visual stays within 20 words (CLAUDE.md §6).
export default function WorkCard({
  id,
  name,
  visual,
  outcome,
  chips = [],
  status,
  url,
  className = "",
  children,
}) {
  const headingId = `${id}-title`;
  return (
    <article
      className={`work-card ${className}`}
      id={id}
      aria-labelledby={headingId}
    >
      <div className="work-visual">{visual}</div>
      <div className="work-body">
        {status && <p className="status-badge">{status}</p>}
        <h3 id={headingId}>{name}</h3>
        <p className="work-outcome">{outcome}</p>
        {chips.length > 0 && (
          <ul className="tags" aria-label="Technologies">
            {chips.slice(0, 3).map((chip) => (
              <li key={chip}>{chip}</li>
            ))}
          </ul>
        )}
        {url && (
          <ExternalLink href={url} label={`Visit site: ${name}`}>
            Visit site
          </ExternalLink>
        )}
        {children && <ReadMore name={name}>{children}</ReadMore>}
      </div>
    </article>
  );
}
