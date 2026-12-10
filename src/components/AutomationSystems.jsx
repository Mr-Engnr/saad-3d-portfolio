import { automationProjects } from "../constants";
import { SectionHeading } from "./Shared";
import ProjectCard, { isOrphan } from "./ProjectCard";

export default function AutomationSystems() {
  return (
    <section
      className="section"
      id="automation-systems"
      aria-labelledby="automation-title"
    >
      <div className="container">
        <SectionHeading
          number="02"
          title="AI Automation Systems"
          id="automation-title"
        >
          Workflows that take repeat work off a team: answering new leads,
          handling order questions, sending outreach.
        </SectionHeading>
        <div className="technical-grid">
          {automationProjects.map((project) => (
            <ProjectCard
              key={project.name}
              project={project}
              wide={isOrphan(project, automationProjects)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
