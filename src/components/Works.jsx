import { projects } from "../constants";
import { asset } from "../site";
import { ExternalLink, SectionHeading } from "./Shared";
import EngineeringArt from "./EngineeringArt";

// 05 / Engineering: one picture and one line per project. Hydroponics uses its
// real photo; the others are drawings (EngineeringArt.jsx).
export default function Works() {
  return (
    <section
      className="section"
      id="technical-work"
      aria-labelledby="technical-title"
    >
      <div className="container">
        <SectionHeading
          number="05"
          title="Engineering Projects"
          id="technical-title"
        />
        <ul className="engineering-grid">
          {projects.map((project) => (
            <li className="engineering-card" key={project.name}>
              <div className="engineering-picture">
                {project.image ? (
                  <img
                    src={asset(`images/${project.image}.webp`)}
                    srcSet={`${asset(`images/${project.image}-400.webp`)} 400w, ${asset(`images/${project.image}.webp`)} 800w`}
                    sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 46vw, 380px"
                    width="800"
                    height="1067"
                    alt={project.alt}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <EngineeringArt name={project.art} />
                )}
              </div>
              <h3>{project.name}</h3>
              <p>{project.line}</p>
              {project.url && (
                <ExternalLink
                  href={project.url}
                  label={`${project.linkLabel}: ${project.name}`}
                >
                  {project.linkLabel}
                </ExternalLink>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
