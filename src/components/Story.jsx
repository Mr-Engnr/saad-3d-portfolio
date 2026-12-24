// An illustrated story: one large scene and one short line at a time. A native
// radio group picks the scene (CSS :checked), so it works with no script;
// src/story.js plays it once in view. `scenes`: [{ caption, Art, note?,
// highlight? }]. The highlighted scene gets an accent frame and caption, a
// wider bar and more time. A story has at most five scenes (index.css).
export default function Story({ id, label, scenes }) {
  return (
    <div className="story" role="group" aria-label={label} data-story>
      {scenes.map(({ caption }, index) => (
        <input
          key={caption}
          className="visually-hidden story-input"
          type="radio"
          name={id}
          id={`${id}-${index + 1}`}
          defaultChecked={index === 0}
          aria-label={`Scene ${index + 1} of ${scenes.length}: ${caption}`}
        />
      ))}
      <div className="story-stage">
        {scenes.map(({ caption, Art, note, highlight }) => (
          <figure
            className={`story-scene${highlight ? " story-highlight" : ""}`}
            key={caption}
          >
            <svg
              viewBox="0 0 800 450"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              focusable="false"
            >
              <Art />
            </svg>
            <figcaption>
              {caption}
              {note && <span className="story-note">{note}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="story-controls">
        <div className="story-bars" aria-hidden="true">
          {scenes.map(({ caption, highlight }, index) => (
            <label
              key={caption}
              className={highlight ? "story-bar-highlight" : undefined}
              htmlFor={`${id}-${index + 1}`}
              title={caption}
            >
              <span className="story-bar">
                <span className="story-fill" />
              </span>
            </label>
          ))}
        </div>
        <button className="story-toggle" type="button" data-story-toggle hidden>
          <span data-story-label>Play</span>
        </button>
      </div>
    </div>
  );
}
