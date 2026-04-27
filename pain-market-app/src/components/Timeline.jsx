import { useMemo } from 'react';
import * as d3 from 'd3';

export default function Timeline({ milestones, activeState, onSelect }) {
  const x = useMemo(
    () => d3.scalePoint().domain(milestones.map((d) => d.year)).range([40, 960]).padding(0.2),
    [milestones]
  );

  return (
    <div className="timeline-wrap">
      <svg viewBox="0 0 1000 120" className="timeline-svg" preserveAspectRatio="none">
        <line x1="30" y1="54" x2="970" y2="54" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
        {milestones.map((m) => {
          const active = m.state === activeState;
          return (
            <g key={m.year} onClick={() => onSelect(m)} className="timeline-node" transform={`translate(${x(m.year)},54)`}>
              <circle r={active ? 10 : 7} fill={active ? '#8ae5ff' : '#e5eef8'} />
              <text y="-16" textAnchor="middle">
                {m.year}
              </text>
              <text y="28" textAnchor="middle" className="timeline-label">
                {m.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
