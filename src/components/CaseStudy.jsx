import { blackRockCaseStudy as study } from "../constants";
import { site } from "../site";
import { Arrow, ExternalLink } from "./Shared";
import { ForEngineers, ReadMore } from "./WorkCard";
import {
  LAPTOP_PAIRED_SIZES,
  LAPTOP_SIZES,
  LaunchFlow,
  Screen,
} from "./BlackRockParts";
import Story from "./Story";
import {
  CrewResponds,
  PhoneBuzzes,
  PipeLeaks,
  SensorFeelsWater,
} from "./AlertScenes";

// 01 / Flagship: the title, one line and up to three chips, then the system
// itself as the control (a native radio group: CSS :checked shows the matching
// screens, so it works in the static build with no script), then the alert
// story and a Book a call link. Read more is a plain 40-word summary plus a
// "For engineers" row; the full case study is its own page
// (CaseStudyPage.jsx). 3D rooms has no screens and is not selectable.

// Captions stay in the markup for screen readers; the visible words live in
// Read more.
function Caption({ children }) {
  return <figcaption className="visually-hidden">{children}</figcaption>;
}

function PortalView({ piece }) {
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

function PairedView({ piece }) {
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

function SingleView({ piece }) {
  const [screen] = piece.screens;
  return (
    <div className={`piece-view view-${piece.key}`}>
      <figure className="view-screen">
        <Screen screen={screen} sizes={LAPTOP_SIZES} />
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

// The alert as a picture story, then the section's Book a call link.
const ALERT_ART = [PipeLeaks, SensorFeelsWater, PhoneBuzzes, CrewResponds];
function AlertStory() {
  const { title, captions, cta } = study.alertStory;
  return (
    <div className="launch-story">
      <h3 className="launch-story-title">{title}</h3>
      <Story
        id="alert-story"
        label={title}
        scenes={captions.map((caption, index) => ({
          caption,
          Art: ALERT_ART[index],
        }))}
      />
      <p className="launch-story-cta">
        {cta}{" "}
        <ExternalLink href={site.calendly} label="Book a call">
          Book a call
        </ExternalLink>
      </p>
    </div>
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
            return piece.key === "portal" ? (
              <PortalView piece={piece} key={piece.key} />
            ) : piece.screens.length > 1 ? (
              <PairedView piece={piece} key={piece.key} />
            ) : (
              <SingleView piece={piece} key={piece.key} />
            );
          })}
        </div>
      </div>

      <div className="container launch-details">
        <AlertStory />

        <div className="story-more">
          <a className="text-link" href={`/${site.caseStudy.path}`}>
            Read the full case study
            <Arrow diagonal={false} />
          </a>
          <ReadMore name={study.name}>
            <p>{study.plain}</p>
            <ForEngineers
              rows
              stack={study.pieces
                .filter((piece) => piece.stack)
                .map((piece) => `${piece.name}: ${piece.stack.join(", ")}`)}
            >
              <LaunchFlow />
            </ForEngineers>
          </ReadMore>
        </div>
      </div>
    </section>
  );
}
