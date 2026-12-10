import { asset } from "../site";

export default function ProjectDetails({ details, name }) {
  return (
    <details className="project-details">
      {/* Same summary treatment as the flagship's .case-details: no default
          marker, a label that swaps on open, and a chevron that turns. */}
      <summary>
        <span className="label-closed">Project details</span>
        <span className="label-open">Hide project details</span>
        <span className="visually-hidden">: {name}</span>
        <svg
          className="case-chevron"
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
          <path d="M6 9l6 6 6-6" />
        </svg>
      </summary>
      <div className="project-details-content">
        <div className="project-overview">
          <h4>Overview</h4>
          <p>{details.overview}</p>
          <ul>
            {details.capabilities.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>
        {details.sections.map((section) => (
          <section
            className="project-detail-section"
            key={section.title}
            aria-label={section.title}
          >
            <h4>{section.title}</h4>
            <p>{section.description}</p>
            <div className="project-gallery">
              {section.images.map((image) => (
                <figure key={image.src}>
                  <a
                    href={asset(`images/${image.src}.webp`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open full-size image: ${image.caption} (opens in a new tab)`}
                  >
                    <img
                      src={asset(`images/${image.src}.webp`)}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ))}
      </div>
    </details>
  );
}
