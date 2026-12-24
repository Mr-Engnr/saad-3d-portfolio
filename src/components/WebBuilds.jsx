import { clientProjects } from "../constants";
import { site, asset } from "../site";
import { SectionHeading } from "./Shared";
import WorkCard from "./WorkCard";

const SIZES =
  "(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 56px), 380px";

function shotSrc(project, shot, width) {
  return asset(`images/web/${project.slug}-${shot.key}-${width}.webp`);
}

function Shot({ project, shot, sizes, lazy = true }) {
  return (
    <a
      className="web-shot device-zoom"
      href={shotSrc(project, shot, 1280)}
      data-zoom
      aria-label={`Enlarge screenshot: ${shot.alt}`}
    >
      <img
        src={shotSrc(project, shot, 800)}
        srcSet={`${shotSrc(project, shot, 640)} 640w, ${shotSrc(project, shot, 800)} 800w, ${shotSrc(project, shot, 1280)} 1280w`}
        sizes={sizes}
        width="1280"
        height="800"
        alt={shot.alt}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
      />
    </a>
  );
}

// One client website: its first screenshot in a browser frame (the one
// visual), one line, the category as chips, Visit site, and Read more with
// the contribution and the second screenshot. Shots open in the shared
// lightbox (src/zoom.js). A project with `loop` plays a short muted video
// over the screenshot on hover (src/hoverloop.js, desktop only).
function WebCard({ project }) {
  const [first, ...more] = project.shots;
  return (
    <WorkCard
      id={`web-${project.slug}`}
      name={project.name}
      outcome={project.outcome}
      chips={project.chips}
      url={project.url}
      className="web-card"
      visual={
        <div className="web-frame">
          <p className="web-frame-bar" aria-hidden="true">
            <span>{project.domain}</span>
          </p>
          <div
            className="web-shots"
            data-hover-video={project.loop ? asset(project.loop) : undefined}
          >
            <Shot project={project} shot={first} sizes={SIZES} />
          </div>
        </div>
      }
    >
      <p>{project.description}</p>
      <dl className="read-more-facts">
        <div>
          <dt>My contribution</dt>
          <dd>{project.contribution}</dd>
        </div>
      </dl>
      {more.map((shot) => (
        <div className="read-more-shot" key={shot.key}>
          <Shot project={project} shot={shot} sizes={SIZES} />
        </div>
      ))}
    </WorkCard>
  );
}

// 03 / Web builds: client websites, shown openly as three small cards.
// #client-work is kept as the section id so old links still land here.
export default function WebBuilds() {
  return (
    <section
      className="section container web-builds"
      id="client-work"
      aria-labelledby="web-builds-title"
    >
      <SectionHeading number="03" title="Web builds" id="web-builds-title">
        Three live client websites.
      </SectionHeading>
      <div className="web-grid">
        {clientProjects.map((project) => (
          <WebCard project={project} key={project.slug} />
        ))}
      </div>
      <p className="web-builds-cta">
        <a className="text-link" href={`mailto:${site.email}`}>
          Don’t see your business? Talk to me.
        </a>
      </p>
    </section>
  );
}
