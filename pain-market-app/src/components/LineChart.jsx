import { useEffect, useMemo, useRef } from 'react';
import * as d3 from 'd3';

export default function LineChart({ data, series, title }) {
  const ref = useRef(null);
  const prepared = useMemo(() => data.map((d) => ({ ...d, year: +d.year })), [data]);

  useEffect(() => {
    if (!ref.current || !prepared.length) return;
    const svg = d3.select(ref.current);
    svg.selectAll('*').remove();

    const w = 460;
    const h = 210;
    const m = { top: 22, right: 18, bottom: 26, left: 48 };
    const x = d3.scaleLinear().domain(d3.extent(prepared, (d) => d.year)).range([m.left, w - m.right]);
    const yMax = d3.max(series.flatMap((s) => prepared.map((d) => d[s.key])));
    const y = d3.scaleLinear().domain([0, yMax || 1]).nice().range([h - m.bottom, m.top]);

    svg.append('g').attr('transform', `translate(0,${h - m.bottom})`).call(d3.axisBottom(x).ticks(5).tickFormat(d3.format('d'))).attr('class', 'chart-axis');
    svg.append('g').attr('transform', `translate(${m.left},0)`).call(d3.axisLeft(y).ticks(4)).attr('class', 'chart-axis');

    series.forEach((s) => {
      const line = d3.line().x((d) => x(d.year)).y((d) => y(d[s.key])).curve(d3.curveMonotoneX);
      const path = svg.append('path').datum(prepared).attr('fill', 'none').attr('stroke', s.color).attr('stroke-width', 2.4).attr('d', line);
      const len = path.node().getTotalLength();
      path.attr('stroke-dasharray', len).attr('stroke-dashoffset', len).transition().duration(700).attr('stroke-dashoffset', 0);
    });

    const tooltip = d3.select(ref.current.parentNode).append('div').attr('class', 'chart-tooltip').style('opacity', 0);
    svg.on('mousemove', (event) => {
      const [px] = d3.pointer(event);
      const yr = Math.round(x.invert(px));
      const closest = prepared.reduce((a, b) => (Math.abs(b.year - yr) < Math.abs(a.year - yr) ? b : a));
      tooltip
        .style('opacity', 1)
        .style('left', `${event.offsetX + 12}px`)
        .style('top', `${event.offsetY + 12}px`)
        .html(`<strong>${closest.year}</strong><br/>${series.map((s) => `${s.label}: ${closest[s.key]}`).join('<br/>')}`);
    });
    svg.on('mouseleave', () => tooltip.style('opacity', 0));

    return () => {
      tooltip.remove();
    };
  }, [prepared, series]);

  return (
    <div className="chart-wrap">
      <div className="chart-title">{title}</div>
      <svg ref={ref} viewBox="0 0 460 210" />
    </div>
  );
}
