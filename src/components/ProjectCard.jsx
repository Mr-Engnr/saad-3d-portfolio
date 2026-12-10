import { asset } from "../site";
import { ExternalLink } from "./Shared";
import ProjectDetails from "./ProjectDetails";

function Architecture({ steps, preview = false }) {
  return (
    <div
      className={preview ? "architecture architecture-preview" : "architecture"}
    >
      <p className="eyebrow">System architecture</p>
      <ol aria-label="Architecture flow">
        {/* The arrow leads each step after the first, so a wrapped line
            starts with "→ Step" instead of ending on a dangling arrow. */}
        {steps.map((step, index) => (
          <li key={step}>
            {index > 0 && (
              <span className="flow-arrow" aria-hidden="true">
                →
              </span>
            )}
            <span className="flow-step">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
// Optional "In → Out" row: what goes into the workflow and what happens.
// It restates the workflow, it is not a quoted real output.
function Example({ example }) {
  return (
    <dl className="project-example">
      <div>
        <dt>In</dt>
        <dd>{example.input}</dd>
      </div>
      <div>
        <dt>Out</dt>
        <dd>{example.output}</dd>
      </div>
    </dl>
  );
}
// A non-featured card left alone on the last row of a 2-column grid.
export function isOrphan(project, list) {
  const regular = list.filter((item) => !item.featured);
  return (
    !project.featured &&
    regular.length % 2 === 1 &&
    project === regular[regular.length - 1]
  );
}
// Tags that already appear as an architecture step ("Gmail", or a part of
// "Form / Gmail") are not repeated as chips.
function uniqueTags(project) {
  const steps = (project.architecture || [])
    .flatMap((step) => step.split(" / "))
    .map((step) => step.trim().toLowerCase());
  return project.tags.filter((tag) => !steps.includes(tag.toLowerCase()));
}

export default function ProjectCard({ project, wide = false }) {
  const tags = uniqueTags(project);
  const previewUrl = project.imageFull
    ? asset(`images/${project.imageFull}.webp`)
    : project.url;
  const ImageContainer = previewUrl ? "a" : "div";
  const linkProps = previewUrl
    ? {
        href: previewUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": `${project.imageFull ? "Open full-size screenshot:" : "Explore"} ${project.name} (opens in a new tab)`,
      }
    : {};
  return (
    <article
      className={`technical-card${project.featured ? " technical-card-featured" : ""}${wide ? " technical-card-wide" : ""}`}
    >
      {project.image ? (
        <ImageContainer className="technical-image" {...linkProps}>
          <img
            src={asset(`images/${project.image}.webp`)}
            srcSet={`${asset(`images/${project.image}-400.webp`)} 400w, ${asset(`images/${project.image}.webp`)} 800w`}
            sizes="(max-width: 767px) calc(100vw - 80px), (max-width: 1239px) calc(50vw - 64px), 540px"
            width={project.imageWidth || 800}
            height={project.imageHeight || 450}
            alt={project.alt}
            loading="lazy"
            decoding="async"
          />
        </ImageContainer>
      ) : (
        project.architecture && (
          <Architecture steps={project.architecture} preview />
        )
      )}
      <div className="technical-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {project.example && <Example example={project.example} />}
        {project.role && (
          <p className="project-role">
            <span>Role</span>
            {project.role}
          </p>
        )}
        {/* The In → Out row replaces the architecture chips when present
            (same flow, plain words); `architecture` still de-dupes tags. */}
        {project.image && project.architecture && !project.example && (
          <Architecture steps={project.architecture} />
        )}
        {/* Below the copy, not above the eyebrow, so card titles stay level. */}
        {project.imageCaption && (
          <p className="image-caption">{project.imageCaption}</p>
        )}
        {tags.length > 0 && (
          <ul className="tags" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
        {project.url && (
          <ExternalLink
            href={project.url}
            label={`${project.linkLabel}: ${project.name}`}
          >
            {project.linkLabel}
          </ExternalLink>
        )}
      </div>
      {project.details && (
        <ProjectDetails details={project.details} name={project.name} />
      )}
    </article>
  );
}
