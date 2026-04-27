import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';

export default function MetricCard({ label, value, suffix = '' }) {
  const [display, setDisplay] = useState(value);
  const sparkRef = useRef(null);

  useEffect(() => {
    const i = d3.interpolateNumber(display, value);
    const t = d3.timer((elapsed) => {
      const p = Math.min(1, elapsed / 450);
      setDisplay(Math.round(i(p)));
      if (p === 1) t.stop();
    });
    return () => t.stop();
  }, [value]);

  const sparkData = useMemo(() => Array.from({ length: 16 }, (_, i) => Math.max(1, value * (0.4 + i / 30) * (0.7 + Math.random() * 0.3))), [value]);

  useEffect(() => {
    const svg = d3.select(sparkRef.current);
    svg.selectAll('*').remove();
    const w = 160;
    const h = 38;
    const x = d3.scaleLinear().domain([0, sparkData.length - 1]).range([0, w]);
    const y = d3.scaleLinear().domain([0, d3.max(sparkData)]).range([h, 0]);
    const line = d3.line().x((_, i) => x(i)).y((d) => y(d));
    svg.append('path').datum(sparkData).attr('fill', 'none').attr('stroke', '#9de8ff').attr('stroke-width', 1.7).attr('d', line);
  }, [sparkData]);

  return (
    <article className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{display.toLocaleString()}{suffix}</div>
      <svg ref={sparkRef} viewBox="0 0 160 38" />
    </article>
  );
}
