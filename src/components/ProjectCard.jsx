import { asset } from "../site";
import ProjectDetails from "./ProjectDetails";
import WorkCard from "./WorkCard";

// Engineering card with a photo (Hydroponics): the photo is the one visual,
// then one line, up to three chips and Read more (ProjectDetails content).
export default function ProjectCard({ project }) {
  const slug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <WorkCard
      id={slug}
      name={project.name}
      outcome={project.outcome}
      chips={project.chips}
      url={project.url}
      className={project.featured ? "work-card-photo" : ""}
      visual={
        <div className="work-photo">
          <img
            src={asset(`images/${project.image}.webp`)}
            srcSet={`${asset(`images/${project.image}-400.webp`)} 400w, ${asset(`images/${project.image}.webp`)} 800w`}
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 56px), 480px"
            width={project.imageWidth || 800}
            height={project.imageHeight || 450}
            alt={project.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      }
    >
      <p>{project.description}</p>
      {project.role && (
        <dl className="read-more-facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Stack</dt>
            <dd>{project.tags.join(" · ")}</dd>
          </div>
        </dl>
      )}
      {project.details && <ProjectDetails details={project.details} />}
    </WorkCard>
  );
}
