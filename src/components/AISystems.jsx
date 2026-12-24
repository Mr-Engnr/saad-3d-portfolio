import { aiProducts, fxTradingAgent } from "../constants";
import { SectionHeading } from "./Shared";
import IconFlow from "./IconFlow";
import Story from "./Story";
import WorkCard, { ForEngineers, ReadMore } from "./WorkCard";
import {
  AiReads,
  NewsBreaks,
  Reviewed,
  SafetyCheck,
  TradePlaced,
} from "./FxScenes";

const FX_ART = [NewsBreaks, AiReads, SafetyCheck, TradePlaced, Reviewed];

// FX agent (client work under NDA: no link, no numbers, no screenshots), told
// as an illustrated story like the leak alert.
function FxStory({ system }) {
  return (
    <article
      className="fx-story"
      id={system.slug}
      aria-labelledby={`${system.slug}-title`}
    >
      <header className="fx-story-head">
        <h3 id={`${system.slug}-title`}>{system.name}</h3>
        <p>{system.outcome}</p>
      </header>
      <Story
        id="fx-story"
        label={`How the ${system.name} works`}
        scenes={system.scenes.map((scene, index) => ({
          ...scene,
          Art: FX_ART[index],
        }))}
      />
      <div className="story-more">
        <ReadMore name={system.name}>
          <p>{system.plain}</p>
          <ForEngineers stack={system.tags}>
            <IconFlow steps={system.flow} label="The five stages of the agent" />
          </ForEngineers>
        </ReadMore>
      </div>
    </article>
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
      className="work-card-wide"
      visual={
        <IconFlow steps={product.flow} label={`How ${product.name} works`} />
      }
    >
      <p>{product.plain}</p>
      <ForEngineers
        stack={product.stack.map(({ name, detail }) =>
          detail ? `${name} (${detail})` : name,
        )}
      >
        <IconFlow
          steps={product.engineerFlow}
          label={`${product.name}, technical view`}
        />
      </ForEngineers>
    </WorkCard>
  );
}

// 02 / AI Systems: the FX story and one card per published AI product.
export default function AISystems() {
  const products = aiProducts.filter((product) => product.published);
  return (
    <section className="section" id="ai-systems" aria-labelledby="ai-title">
      <div className="container">
        <SectionHeading number="02" title="AI Systems" id="ai-title">
          AI agents I’ve built, including a trading system delivered for a
          paying client.
        </SectionHeading>
        <FxStory system={fxTradingAgent} />
        {products.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
