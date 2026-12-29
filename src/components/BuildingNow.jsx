import { buildingNow } from "../constants";
import { ExternalLink, SectionHeading } from "./Shared";
import BuildingArt from "./BuildingArt";

const FACTS = [
  ["problem", "The problem"],
  ["does", "What it does"],
  ["works", "Works today"],
  ["next", "What’s next"],
];

// 04 / Building now: one full-width row per product of the owner's own, picture
// on one side and text on the other, alternating. A product gets a "Try it"
// link (`url`) only once its public site has been tested.
export default function BuildingNow() {
  return (
    <section
      className="section section-compact"
      id="building-now"
      aria-labelledby="building-title"
    >
      <div className="container">
        <SectionHeading number="04" title="Building now" id="building-title">
          My own products in progress.
        </SectionHeading>
        <ul className="building-rows">
          {buildingNow.slice(0, 3).map((item) => (
            <li className="building-row" key={item.name}>
              <div className="building-picture">
                <BuildingArt name={item.art} />
              </div>
              <div className="building-copy">
                <div className="building-head">
                  <h3>{item.name}</h3>
                  <p className="status-badge">{item.status}</p>
                </div>
                <dl className="building-facts">
                  {FACTS.map(([key, label]) => (
                    <div key={key}>
                      <dt>{label}</dt>
                      <dd>{item[key]}</dd>
                    </div>
                  ))}
                </dl>
                {item.url && (
                  <ExternalLink href={item.url} label={`Try it: ${item.name}`}>
                    Try it
                  </ExternalLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
