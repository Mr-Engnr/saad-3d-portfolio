import { SectionHeading } from "./Shared";
import { asset } from "../site";

// 07 / About: the portrait and two sentences.
export default function About() {
  return (
    <section
      className="section section-compact"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container">
        <SectionHeading
          number="07"
          label="About"
          title="An engineering foundation."
          id="about-title"
        />
        <div className="about-layout">
          <img
            className="about-portrait"
            src={asset("images/portrait-640.webp")}
            srcSet={`${asset("images/portrait-320.webp")} 320w, ${asset("images/portrait-640.webp")} 640w, ${asset("images/portrait-960.webp")} 960w`}
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) 34vw, 420px"
            width="640"
            height="640"
            loading="lazy"
            decoding="async"
            alt="Portrait of Rana Saad Safdar"
          />
          <p className="about-copy">
            I'm Rana Saad Safdar, a Computer Engineer focused on AI and
            automation. I like working where software meets real systems:
            connecting an AI model to a workflow, making data usable, or getting
            an application into people's hands.
          </p>
        </div>
      </div>
    </section>
  );
}
