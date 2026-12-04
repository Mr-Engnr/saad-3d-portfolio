import { processSteps } from "../constants";
import { site } from "../site";
import { Arrow } from "./Shared";

// How an engagement runs: three steps, then the page's second "Book a call".
export default function Process() {
  return (
    <section
      className="section section-compact process"
      id="process"
      aria-labelledby="process-title"
    >
      <div className="container process-layout">
        <header className="process-heading">
          <h2 id="process-title">How working with me works.</h2>
        </header>
        <ol className="process-steps">
          {processSteps.map((step, index) => (
            <li className="process-step" key={step.title}>
              <span className="process-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
            </li>
          ))}
        </ol>
        <div className="process-cta">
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
        </div>
      </div>
    </section>
  );
}
