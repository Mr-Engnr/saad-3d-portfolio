// An illustrated story: the picture on the left, its steps on the right (below
// the picture on phones). The steps are labels for a native radio group, so
// picking one works with no script; src/story.js plays the story once in view.
// `scenes`: [{ caption, Art, note?, highlight? }]. The highlighted scene gets
// an accent frame, an accent step and more time. At most five (index.css).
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
        />
      ))}
      <div className="story-stage" aria-hidden="true">
        {scenes.map(({ caption, Art, highlight }) => (
          <div
            className={`story-scene${highlight ? " story-highlight" : ""}`}
            key={caption}
          >
            <svg
              viewBox="0 0 800 450"
              preserveAspectRatio="xMidYMid slice"
              focusable="false"
            >
              <Art />
            </svg>
          </div>
        ))}
      </div>
      <div className="story-side">
        <div className="story-steps">
          {scenes.map(({ caption, note, highlight }, index) => (
            <label
              key={caption}
              className={`story-step${highlight ? " story-step-highlight" : ""}`}
              htmlFor={`${id}-${index + 1}`}
            >
              <span className="story-number" aria-hidden="true">
                {index + 1}
              </span>
              <span className="story-caption">
                {caption}
                {note && <span className="story-note"> {note}</span>}
              </span>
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
