import { projects, additionalProjects } from "../constants";
import { ExternalLink, SectionHeading } from "./Shared";
import ProjectCard from "./ProjectCard";

// Engineering background, kept short: the featured project (Hydroponics, a
// real photo) is the one visual card; everything else is a compact text list
// with no preview images, followed by the "More projects" links.
export default function Works() {
  const featured = projects.filter((project) => project.featured);
  const listed = projects.filter((project) => !project.featured);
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
        >
          My engineering background: embedded systems, machine learning, data,
          and cloud.
        </SectionHeading>
        {featured.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
        {/* `additional-work` is also the scroll-reveal hook in reveal.js. */}
        <div className="additional-work">
          <ul className="engineering-list">
            {listed.map((project) => (
              <li className="engineering-row" key={project.name}>
                <div className="engineering-copy">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.tags?.length > 0 && (
                    <p className="engineering-stack">
                      <span className="visually-hidden">Built with: </span>
                      {project.tags.slice(0, 3).join(" · ")}
                    </p>
                  )}
                </div>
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
          {additionalProjects.length > 0 && (
            <div className="engineering-more">
              <p className="eyebrow">More projects</p>
              <ul>
                {additionalProjects.map((project) => (
                  <li key={project.name}>
                    <ExternalLink href={project.url}>{project.name}</ExternalLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
