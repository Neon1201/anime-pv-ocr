const COPY = {
  overview: {
    left: 'Engineered for Relief. Designed for Profit.',
    right: 'Pain. Profits. A Public Health Crisis.',
  },
  birth: {
    left: 'FDA approval and extended-release framing created confidence around long-acting relief.',
    right: 'Signals of harm remain faint, but risk begins to surface at the edge of the market.',
  },
  marketing: {
    left: 'Sales representatives, medical framing, and promotional spending accelerate adoption.',
    right: 'Prescriptions and revenues surge, pulling the system toward downstream harms.',
  },
  risk: {
    left: 'Risk communication minimizes addiction concerns in clinical contexts.',
    right: 'Dependence, misuse, overdose, and family harm accumulate in communities.',
  },
  'human-cost': {
    left: 'The original promise remains present, but no longer defines the story.',
    right: 'Overdose mortality and legal fallout dominate the landscape.',
  },
  evidence: {
    left: 'Documents and records expose the machinery behind market growth.',
    right: 'Evidence connects claims, outcomes, and accountability over time.',
  },
};

export default function NarrativePanel({ state, side }) {
  return <p className="narrative-copy">{COPY[state]?.[side]}</p>;
}
