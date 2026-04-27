import ThreePillScene from './ThreePillScene';
import NarrativePanel from './NarrativePanel';
import MetricCard from './MetricCard';
import LineChart from './LineChart';
import ClaimRealityPanel from './ClaimRealityPanel';

export default function MainStage({ state, metricsPoint, metrics, claims, onPressStart, onPressEnd, pressed }) {
  const stateClass = `state-${state}`;
  return (
    <section className={`main-stage ${stateClass}`}>
      <article className="side-panel left-panel">
        <h2>The Product / Medical Promise</h2>
        <NarrativePanel state={state} side="left" />
        {(state === 'birth' || state === 'marketing') && (
          <div className="cards-grid">
            {['FDA Approval 1996', 'Extended-release promise', 'Long-acting relief', 'Positioned as safe and effective'].map((t) => (
              <div key={t} className="glass-card">{t}</div>
            ))}
          </div>
        )}
        {state === 'marketing' && (
          <div className="nodes">
            {['Medical framing', 'Sales representatives', 'Doctor education', 'Fifth vital sign', 'Promotional spending'].map((n) => (
              <button key={n}>{n}</button>
            ))}
          </div>
        )}
      </article>

      <article className="center-panel">
        <ThreePillScene state={state} pressed={pressed} onPressStart={onPressStart} onPressEnd={onPressEnd} />
        {state === 'overview' && <p className="cta">Press and hold the pill to begin.</p>}
      </article>

      <article className="side-panel right-panel">
        <h2>The Human Cost / Market Consequences</h2>
        <NarrativePanel state={state} side="right" />
        <div className="metrics-row">
          <MetricCard label="Sales (USD M)" value={metricsPoint.salesUSD} />
          <MetricCard label="Prescriptions (K)" value={metricsPoint.prescriptions} />
          <MetricCard label="Overdose deaths" value={metricsPoint.overdoseDeaths} />
        </div>
        {(state === 'marketing' || state === 'human-cost') && (
          <LineChart
            data={metrics}
            title={state === 'human-cost' ? 'Overdose trend and legal burden' : 'Prescription and sales acceleration'}
            series={
              state === 'human-cost'
                ? [
                    { key: 'overdoseDeaths', label: 'Overdose deaths', color: '#ff6262' },
                    { key: 'legalSettlements', label: 'Legal settlements', color: '#ffd18e' },
                  ]
                : [
                    { key: 'salesUSD', label: 'Sales', color: '#9de8ff' },
                    { key: 'prescriptions', label: 'Prescriptions', color: '#73b7ff' },
                  ]
            }
          />
        )}
        {state === 'risk' && <ClaimRealityPanel claims={claims} />}
        {state === 'human-cost' && <div className="heatmap-placeholder">State-level impact heatmap placeholder</div>}
      </article>
    </section>
  );
}
