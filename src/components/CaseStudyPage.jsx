import { blackRockCaseStudy as study } from "../constants";
import { site } from "../site";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Arrow, ExternalLink } from "./Shared";
import { LAPTOP_SIZES, LaunchFlow, Screen } from "./BlackRockParts";

// The full Black Rock case study, on its own page (site.caseStudy.path). Same
// data as the home section; the home page only carries the short version.
function Piece({ piece }) {
  const laptops = piece.screens.filter((screen) => screen.frame === "laptop");
  const phones = piece.screens.filter((screen) => screen.frame === "phone");
  return (
    <section className="case-block" aria-labelledby={`case-${piece.key}`}>
      <h2 id={`case-${piece.key}`}>
        {piece.name}
        {piece.status && <span className="map-status">{piece.status}</span>}
      </h2>
      <p className="case-lead">{piece.detail}</p>
      {[...laptops, ...phones].map((screen) => (
        <figure className={`case-shot case-shot-${screen.frame}`} key={screen.key}>
          <div className="case-shot-stage">
            <Screen screen={screen} sizes={LAPTOP_SIZES} />
          </div>
          <figcaption>
            <p>{screen.caption}</p>
            {screen.callouts && (
              <ul>
                {screen.callouts.map(({ text }) => (
                  <li key={text}>{text}</li>
                ))}
              </ul>
            )}
          </figcaption>
        </figure>
      ))}
      {piece.stack && (
        <p className="case-stack">
          <span>Built with</span> {piece.stack.join(" · ")}
        </p>
      )}
    </section>
  );
}

export default function CaseStudyPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar home="/" />
      <main id="main" className="case-page">
        <article className="container" aria-labelledby="case-page-title">
          <header className="case-head" id="top">
            <a className="text-link" href="/#work">
              ← Back to all work
            </a>
            <p className="eyebrow">Case study</p>
            <h1 id="case-page-title">{study.name}</h1>
            <p className="case-intro">{study.summary}</p>
            <dl className="launch-facts">
              <div>
                <dt>Role</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>Client</dt>
                <dd>An electrical contractor in Colorado.</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{study.status}</dd>
              </div>
              <div className="launch-facts-link">
                <dt className="visually-hidden">Live site</dt>
                <dd>
                  <ExternalLink
                    href={study.url}
                    label={`Visit site: ${study.name}`}
                  >
                    Visit site
                  </ExternalLink>
                </dd>
              </div>
            </dl>
          </header>
          <section className="case-block" aria-labelledby="case-problem">
            <h2 id="case-problem">The problem</h2>
            <p className="case-lead">{study.problem}</p>
          </section>
          {study.pieces.map((piece) => (
            <Piece piece={piece} key={piece.key} />
          ))}
          <section className="case-block" aria-labelledby="case-features">
            <h2 id="case-features">Key features</h2>
            <div className="case-features">
              {study.features.map((group) => (
                <div key={group.group}>
                  <h3>{group.group}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section className="case-block" aria-labelledby="case-engineers">
            <h2 id="case-engineers">For engineers</h2>
            <p className="case-lead">
              {study.hostingLabel}. {study.hosting}
            </p>
            <LaunchFlow />
          </section>
          <section className="case-end" aria-labelledby="case-end-title">
            <h2 id="case-end-title">{study.alertStory.cta}</h2>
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
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
