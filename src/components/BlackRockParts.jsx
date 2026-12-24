import { blackRockCaseStudy as study } from "../constants";
import { asset } from "../site";

// Black Rock pieces shared by the home section (CaseStudy.jsx) and the full
// case study page (CaseStudyPage.jsx). Each screen links to its full-size
// image; src/zoom.js turns that link into an in-page lightbox.
export const LAPTOP_SIZES =
  "(max-width: 767px) calc(100vw - 72px), (max-width: 1023px) calc(100vw - 120px), 780px";
export const LAPTOP_PAIRED_SIZES =
  "(max-width: 767px) calc(70vw - 40px), (max-width: 1023px) 66vw, 600px";

export function Screen({ screen, sizes, priority = false }) {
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

// A small static diagram of how the pieces fit together. Only links backed by
// the facts are drawn (see the `flow` comment in constants).
export function LaunchFlow() {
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
