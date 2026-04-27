import { useEffect, useMemo, useState } from 'react';
import milestones from './data/milestones.json';
import metrics from './data/metrics.json';
import claims from './data/claims.json';
import evidence from './data/evidence.json';
import MainStage from './components/MainStage';
import Timeline from './components/Timeline';
import EvidenceDrawer from './components/EvidenceDrawer';

const NAV_STATES = [
  { label: 'Overview', state: 'overview' },
  { label: 'Birth of the Drug', state: 'birth' },
  { label: 'Marketing Engine', state: 'marketing' },
  { label: 'Human Cost', state: 'human-cost' },
  { label: 'Evidence', state: 'evidence' },
];

function nearestMetricForState(stateName) {
  const map = {
    overview: 1996,
    birth: 1996,
    marketing: 2001,
    risk: 2007,
    'human-cost': 2017,
    evidence: 2020,
  };
  const yr = map[stateName] ?? 1996;
  return metrics.find((m) => m.year === yr) ?? metrics[0];
}

export default function App() {
  const [activeState, setActiveState] = useState('overview');
  const [pressed, setPressed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (activeState === 'evidence') setDrawerOpen(true);
  }, [activeState]);

  const metricPoint = useMemo(() => nearestMetricForState(activeState), [activeState]);

  const handlePressStart = () => {
    setPressed(true);
    window.clearTimeout(window.__pillTimer);
    window.__pillTimer = window.setTimeout(() => {
      setActiveState('marketing');
    }, 2000);
  };

  const handlePressEnd = () => {
    setPressed(false);
    window.clearTimeout(window.__pillTimer);
  };

  const jumpState = (stateName) => {
    setActiveState(stateName);
    setDrawerOpen(stateName === 'evidence');
  };

  return (
    <div className={`app-shell state-${activeState}`}>
      <header className="top-nav">
        <div className="brand">Pain as a Market</div>
        <nav>
          {NAV_STATES.map((item) => (
            <button key={item.state} className={activeState === item.state ? 'active' : ''} onClick={() => jumpState(item.state)}>
              {item.label}
            </button>
          ))}
          <button>Search</button>
          <button>Saved</button>
          <button>Share</button>
        </nav>
      </header>

      <MainStage
        state={activeState}
        metricsPoint={metricPoint}
        metrics={metrics}
        claims={claims}
        onPressStart={handlePressStart}
        onPressEnd={handlePressEnd}
        pressed={pressed}
      />

      <Timeline milestones={milestones} activeState={activeState} onSelect={(m) => jumpState(m.state)} />

      <EvidenceDrawer open={drawerOpen} evidence={evidence} onClose={() => setDrawerOpen(false)} />
    </div>
  );
}
