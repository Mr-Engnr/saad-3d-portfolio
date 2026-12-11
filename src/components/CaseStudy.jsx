import { blackRockCaseStudy as study } from "../constants";
import { asset, site } from "../site";
import { ExternalLink } from "./Shared";
import IconFlow from "./IconFlow";

// 01 / Flagship case study as a full-width "launch", visual-first: the title,
// one line and up to three chips, then the system itself as the control (a
// native radio group: CSS :checked shows the matching screens, so it works in
// the static build with no script), then the alert replay, which ends on the
// Book a call link. Everything else (the pieces' details, what the screens
// show, the diagram, features, hosting, facts) sits in one Read more.
// 3D rooms has no screens and is not selectable. Each screen links to its
// full-size image; src/zoom.js turns that link into an in-page lightbox.

const LAPTOP_SIZES =
  "(max-width: 767px) calc(100vw - 72px), (max-width: 1023px) calc(100vw - 120px), 780px";
const LAPTOP_PAIRED_SIZES =
  "(max-width: 767px) calc(70vw - 40px), (max-width: 1023px) 66vw, 600px";

function Screen({ screen, sizes, priority = false }) {
  const isPhone = screen.frame === "phone";
  const base = asset(`images/${screen.src}`);
  const full = isPhone ? `${base}-696.webp` : `${base}-1280.webp`;
  const image = isPhone ? (
    <img
      src={`${base}-348.webp`}
      srcSet={`${base}-348.webp 348w, ${base}-696.webp 696w`}
      sizes="(max-width: 767px) 26vw, 180px"
      width="348"
      height="756"
      alt={screen.alt}
      loading="lazy"
      decoding="async"
    />
  ) : (
    <img
      src={`${base}-800.webp`}
      srcSet={`${base}-640.webp 640w, ${base}-800.webp 800w, ${base}-1280.webp 1280w`}
      sizes={sizes}
      width="1280"
      height="800"
      alt={screen.alt}
      loading={priority ? "eager" : "lazy"}
      // React 18 passes the lowercase attribute through unchanged.
      fetchpriority={priority ? "high" : undefined}
      decoding="async"
    />
  );
  return (
    <div className={isPhone ? "device device-phone" : "device device-laptop"}>
      <div className="device-screen">
        <a
          className="device-zoom"
          href={full}
          data-zoom
          aria-label={`Enlarge screenshot: ${screen.caption}`}
        >
          {image}
        </a>
      </div>
      {!isPhone && <div className="device-base" aria-hidden="true" />}
    </div>
  );
}

// Captions stay in the markup for screen readers; the visible words live in
// Read more.
function Caption({ children }) {
  return <figcaption className="visually-hidden">{children}</figcaption>;
}

function PortalView({ piece, priority }) {
  // Two screens with their own small switch (Schedule / Estimate).
  return (
    <div className="piece-view view-portal">
      {piece.screens.map((screen, index) => (
        <input
          key={screen.key}
          className="visually-hidden"
          type="radio"
          name="portal-screen"
          id={`screen-${screen.key}`}
          defaultChecked={index === 0}
          aria-label={`Show the ${screen.label.toLowerCase()} screen`}
        />
      ))}
      <div className="view-screens">
        {piece.screens.map((screen, index) => (
          <figure
            className={`view-screen screen-${screen.key}`}
            key={screen.key}
          >
            <Screen
              screen={screen}
              sizes={LAPTOP_SIZES}
              priority={priority && index === 0}
            />
            <Caption>{screen.caption}</Caption>
          </figure>
        ))}
      </div>
      <div className="screen-switch" aria-hidden="true">
        {piece.screens.map((screen) => (
          <label htmlFor={`screen-${screen.key}`} key={screen.key}>
            {screen.label}
          </label>
        ))}
      </div>
    </div>
  );
}

function PairedView({ piece, priority }) {
  // Laptop and phone side by side (building monitoring).
  return (
    <div className={`piece-view view-${piece.key}`}>
      <figure className="view-pair">
        <div className="view-pair-devices">
          {piece.screens.map((screen, index) => (
            <Screen
              key={screen.key}
              screen={screen}
              sizes={LAPTOP_PAIRED_SIZES}
              priority={priority && index === 0}
            />
          ))}
        </div>
        <Caption>
          {piece.screens.map((screen) => screen.caption).join(" ")}
        </Caption>
      </figure>
    </div>
  );
}

function SingleView({ piece, priority }) {
  const [screen] = piece.screens;
  return (
    <div className={`piece-view view-${piece.key}`}>
      <figure className="view-screen">
        <Screen screen={screen} sizes={LAPTOP_SIZES} priority={priority} />
        <Caption>{screen.caption}</Caption>
      </figure>
    </div>
  );
}

// The switcher: piece names only (3D rooms is shown as Planned, never
// selectable). Each piece's line and detail are in Read more.
function MapPiece({ piece }) {
  if (!piece.screens.length) {
    return (
      <div className="map-piece map-piece-planned">
        <span className="map-name">
          {piece.name}
          {piece.status && <span className="map-status">{piece.status}</span>}
        </span>
      </div>
    );
  }
  return (
    <label className="map-piece" htmlFor={`piece-${piece.key}`}>
      <span className="map-name">{piece.name}</span>
    </label>
  );
}

// Read more: what each piece is, what its screens show, and its stack.
function PieceDetails() {
  return (
    <div className="case-pieces">
      {study.pieces.map((piece) => {
        const notes = piece.screens.flatMap((screen) =>
          (screen.callouts || []).map((callout) => callout.text),
        );
        return (
          <div className="case-piece" key={piece.key}>
            <h4>
              {piece.name}
              {piece.status && (
                <span className="map-status">{piece.status}</span>
              )}
            </h4>
            <p>{piece.detail}</p>
            {notes.length > 0 && (
              <ul>
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            )}
            {piece.stack?.length > 0 && (
              <p className="case-piece-stack">
                <span className="visually-hidden">Built with: </span>
                {piece.stack.join(" · ")}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// A small static diagram of how the pieces fit together. Only links backed by
// the facts are drawn (see the `flow` comment in constants).
function LaunchFlow() {
  const { flow } = study;
  const byKey = Object.fromEntries(
    study.pieces.map((piece) => [piece.key, piece]),
  );
  return (
    <figure className="launch-flow" aria-labelledby="launch-flow-title">
      <figcaption className="launch-flow-title" id="launch-flow-title">
        {flow.title}
      </figcaption>
      <div className="launch-flow-map">
        <p className="launch-flow-label launch-flow-label-site">
          {flow.websiteLabel}
        </p>
        <div className="launch-flow-node launch-flow-site">
          <p className="launch-flow-name">{byKey.website.name}</p>
          <p className="launch-flow-line">{byKey.website.line}</p>
        </div>
        <p className="launch-flow-label launch-flow-label-server">
          {study.hostingLabel}
        </p>
        <div className="launch-flow-portal">
          <p className="launch-flow-name">
            {byKey.portal.name}
            <span className="launch-flow-portal-note">{flow.portalLabel}</span>
          </p>
          <div className="launch-flow-row">
            <div className="launch-flow-node launch-flow-inner">
              <p className="launch-flow-name">Field work</p>
              <p className="launch-flow-line">{byKey.portal.line}</p>
            </div>
            <div className="launch-flow-link">
              <svg
                width="32"
                height="12"
                viewBox="0 0 32 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M1 6h30M6 1 1 6l5 5M26 1l5 5-5 5" />
              </svg>
              <span>{flow.switchLabel}</span>
            </div>
            <div className="launch-flow-node launch-flow-inner">
              <p className="launch-flow-name">{byKey.monitoring.name}</p>
              <ol className="launch-flow-chain">
                {flow.monitoringChain.map((step, index) => (
                  <li key={step}>
                    {index > 0 && (
                      <span className="flow-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                    <span className="launch-flow-step">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="launch-flow-planned">
            <p className="launch-flow-name">
              {byKey.rooms.name}
              <span className="map-status">{byKey.rooms.status}</span>
            </p>
            <p className="launch-flow-line">{byKey.rooms.line}</p>
          </div>
        </div>
      </div>
    </figure>
  );
}

// "Watch an alert arrive". The markup is the finished state; alertreplay.js
// arms it below the fold and plays it once (CSS only, off under reduced
// motion and in print).
function AlertReplay() {
  const replay = study.alertReplay;
  return (
    <figure
      className="alert-replay"
      aria-labelledby="alert-replay-title"
      data-alert-replay
    >
      <figcaption className="alert-replay-head">
        <span className="alert-replay-title" id="alert-replay-title">
          {replay.title}
        </span>
        <span className="alert-replay-caption">{replay.caption}</span>
      </figcaption>
      <div className="alert-replay-body">
        <IconFlow
          steps={replay.steps}
          label="How an alert reaches the crew"
          className="alert-flow"
        />
        <div className="alert-card" aria-hidden="true">
          <p className="alert-card-title">{replay.card.title}</p>
          <p className="alert-card-place">{replay.card.place}</p>
          <p className="alert-card-status">
            <span className="alert-card-before">{replay.card.before}</span>
            <span className="alert-card-after">{replay.card.after}</span>
          </p>
        </div>
      </div>
      <p className="alert-replay-cta">
        {replay.cta}{" "}
        <ExternalLink href={site.calendly} label="Book a call">
          Book a call
        </ExternalLink>
      </p>
    </figure>
  );
}

export default function CaseStudy() {
  const selectable = study.pieces.filter((piece) => piece.screens.length);
  const ordered = [
    ...study.pieces.filter((piece) => piece.hosted),
    ...study.pieces.filter((piece) => !piece.hosted),
  ];
  const defaultKey = selectable.some((piece) => piece.key === study.defaultPiece)
    ? study.defaultPiece
    : selectable[0].key;
  return (
    <section
      className="section launch"
      id={study.slug}
      aria-labelledby="case-title"
    >
      <header className="container launch-head" id="work">
        <p className="eyebrow">
          <span>01</span> / Flagship case study
        </p>
        <h2 id="case-title" className="launch-title">
          {study.name}
        </h2>
        <p className="launch-value">{study.outcome}</p>
        <ul className="tags launch-chips" aria-label="Technologies">
          {study.chips.slice(0, 3).map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>
      </header>

      <div
        className="container launch-system"
        role="group"
        aria-labelledby="launch-system-label"
      >
        <p className="visually-hidden" id="launch-system-label">
          {study.name}: choose a piece of the system to see its screens
        </p>
        {selectable.map((piece) => (
          <input
            key={piece.key}
            className="visually-hidden"
            type="radio"
            name="launch-piece"
            id={`piece-${piece.key}`}
            defaultChecked={piece.key === defaultKey}
            aria-label={piece.name}
          />
        ))}

        <div className="piece-map">
          {ordered.map((piece) => (
            <MapPiece piece={piece} key={piece.key} />
          ))}
        </div>

        <div className="launch-stage">
          {selectable.map((piece) => {
            const priority = piece.key === defaultKey;
            return piece.key === "portal" ? (
              <PortalView piece={piece} priority={priority} key={piece.key} />
            ) : piece.screens.length > 1 ? (
              <PairedView piece={piece} priority={priority} key={piece.key} />
            ) : (
              <SingleView piece={piece} priority={priority} key={piece.key} />
            );
          })}
        </div>
      </div>

      <div className="container launch-details">
        <AlertReplay />

        <details className="case-details">
          <summary>
            <span className="label-closed">Read more</span>
            <span className="label-open">Show less</span>
            <span className="visually-hidden">: the {study.name} case study</span>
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
          <div className="case-body">
            <section className="case-block" aria-labelledby="case-problem">
              <h3 id="case-problem">Problem</h3>
              <p className="case-lead">{study.summary}</p>
              <p className="case-lead">{study.problem}</p>
            </section>
            <section className="case-block" aria-labelledby="case-pieces">
              <h3 id="case-pieces">The pieces</h3>
              <PieceDetails />
            </section>
            <section className="case-block" aria-labelledby="launch-flow-title">
              <LaunchFlow />
            </section>
            <section className="case-block" aria-labelledby="case-features">
              <h3 id="case-features">Key features</h3>
              <div className="case-features">
                {study.features.map((group) => (
                  <div key={group.group}>
                    <h4>{group.group}</h4>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
            <section className="case-block" aria-labelledby="case-hosting">
              <h3 id="case-hosting">Hosting</h3>
              <p className="case-lead">
                {study.hostingLabel}. {study.hosting}
              </p>
            </section>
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
                <dd>
                  <span className="status-badge">{study.status}</span>
                </dd>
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
          </div>
        </details>
      </div>
    </section>
  );
}
