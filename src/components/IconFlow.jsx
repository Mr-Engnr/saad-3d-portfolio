import { createElement } from "react";
import { icons } from "../icons";

// The four step types and their fixed tints (CLAUDE.md §6, "Icon flows"):
// input/data, AI/logic, people, output. The colour always means the type.
const TYPES = {
  input: "Input",
  ai: "AI / logic",
  people: "People",
  output: "Output",
};

export function Icon({ name, size = 20 }) {
  const nodes = icons[name];
  if (!nodes) throw new Error(`Unknown icon: ${name}`);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {nodes.map(([tag, attrs], index) => createElement(tag, { key: index, ...attrs }))}
    </svg>
  );
}

// A left-to-right flow of icon steps joined by arrows; it stacks into a
// vertical list on phones (CSS). Each step: { icon, label, type, detail?,
// gate? }. `compact` is the smaller size used inside "Building now" cards.
// The list is the accessible text: the label (and detail) are read in order,
// the icons and arrows are decorative.
export default function IconFlow({ steps, label, compact = false, className = "" }) {
  return (
    <ol
      className={`icon-flow${compact ? " icon-flow-compact" : ""} ${className}`}
      aria-label={label}
      style={{ "--flow-count": steps.length }}
    >
      {steps.map((step, index) => {
        if (!TYPES[step.type]) throw new Error(`Unknown flow type: ${step.type}`);
        return (
          <li
            key={step.label}
            className={`flow-node flow-${step.type}${step.gate ? " flow-gate" : ""}`}
            style={{ "--step": index }}
          >
            {index > 0 && (
              <span className="flow-link" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            )}
            <span className="flow-icon">
              <Icon name={step.icon} size={compact ? 18 : 22} />
            </span>
            <span className="flow-text">
              <span className="flow-label">{step.label}</span>
              {step.detail && <span className="flow-detail">{step.detail}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
