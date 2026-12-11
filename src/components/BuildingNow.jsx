import { buildingNow } from "../constants";
import { SectionHeading } from "./Shared";
import IconFlow from "./IconFlow";

// 04 / Building now: small cards for the owner's own products in progress.
// Each is a status pill, a name, one line and one visual (a compact icon
// flow). No links until a product launches.
export default function BuildingNow() {
  return (
    <section
      className="section section-compact"
      id="building-now"
      aria-labelledby="building-title"
    >
      <div className="container">
        <SectionHeading number="04" title="Building now" id="building-title">
          My own products in progress. None is launched yet.
        </SectionHeading>
        <ul className="building-grid">
          {buildingNow.slice(0, 3).map((item) => (
            <li className="building-card" key={item.name}>
              <IconFlow
                steps={item.flow}
                label={`How ${item.name} works`}
                compact
              />
              <div className="building-copy">
                <p className="status-badge">{item.status}</p>
                <h3>{item.name}</h3>
                <p>{item.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
