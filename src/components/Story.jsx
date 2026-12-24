// An illustrated story: one large scene and one short line at a time. A native
// radio group picks the scene (CSS :checked), so it works with no script;
// src/story.js plays it once in view. `scenes`: [{ caption, Art }].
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
        {scenes.map(({ caption, Art }) => (
          <figure className="story-scene" key={caption}>
            <svg
              viewBox="0 0 800 450"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
              focusable="false"
            >
              <Art />
            </svg>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="story-controls">
        <div className="story-bars" aria-hidden="true">
          {scenes.map(({ caption }, index) => (
            <label
              key={caption}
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
