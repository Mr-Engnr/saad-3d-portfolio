import { aiProducts, fxTradingAgent } from "../constants";
import { SectionHeading } from "./Shared";
import IconFlow from "./IconFlow";
import WorkCard from "./WorkCard";

// FX agent (client work under NDA: no link, no numbers, no screenshots).
function FxCard({ system }) {
  return (
    <WorkCard
      id={system.slug}
      name={system.name}
      outcome={system.outcome}
      chips={system.chips}
      visual={
        <IconFlow steps={system.flow} label={`How ${system.name} works`} />
      }
    >
      <p>{system.summary}</p>
      <dl className="read-more-facts">
        <div>
          <dt>Engagement</dt>
          <dd>{system.engagement}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{system.role}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{system.tags.join(" · ")}</dd>
        </div>
      </dl>
      <h4>How an order moves</h4>
      <ol className="read-more-steps">
        {system.stages.map((stage) => (
          <li key={stage.name}>
            <strong>{stage.name}.</strong> {stage.detail}
          </li>
        ))}
      </ol>
      <p>{system.safetyNote}</p>
    </WorkCard>
  );
}

function ProductCard({ product }) {
  return (
    <WorkCard
      id={product.slug}
      name={product.name}
      outcome={product.outcome}
      chips={product.chips}
      url={product.url}
      visual={
        <IconFlow steps={product.flow} label={`How ${product.name} works`} />
      }
    >
      <p>{product.description}</p>
      {product.contribution && (
        <dl className="read-more-facts">
          <div>
            <dt>My contribution</dt>
            <dd>{product.contribution}</dd>
          </div>
        </dl>
      )}
      {product.highlights?.length > 0 && (
        <>
          <h4>Highlights</h4>
          <ul>
            {product.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </>
      )}
      {product.stack?.length > 0 && (
        <>
          <h4>Stack</h4>
          <ul>
            {product.stack.map((item) => (
              <li key={item.name}>
                {item.name}
                {item.detail && <>: {item.detail}</>}
              </li>
            ))}
          </ul>
        </>
      )}
    </WorkCard>
  );
}

// 02 / AI Systems: the FX agent and published AI products, one card each.
// Every product needs `outcome` and `flow` (see CLAUDE.md §5 A2).
export default function AISystems() {
  const products = aiProducts.filter((product) => product.published);
  return (
    <section className="section" id="ai-systems" aria-labelledby="ai-title">
      <div className="container">
        <SectionHeading number="02" title="AI Systems" id="ai-title">
          AI agents I’ve built, including a trading system delivered for a
          paying client.
        </SectionHeading>
        <div className="work-grid">
          <FxCard system={fxTradingAgent} />
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
