import { useMemo, useState } from 'react';

export default function EvidenceDrawer({ open, evidence, onClose }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [active, setActive] = useState(null);

  const categories = ['All', ...new Set(evidence.map((e) => e.category))];
  const filtered = useMemo(
    () =>
      evidence.filter((e) => {
        const c = category === 'All' || e.category === category;
        const q = !query || `${e.title} ${e.whatItProves}`.toLowerCase().includes(query.toLowerCase());
        return c && q;
      }),
    [category, evidence, query]
  );

  return (
    <aside className={`evidence-drawer ${open ? 'open' : ''}`}>
      <header>
        <h3>Evidence Archive</h3>
        <button onClick={onClose}>Close</button>
      </header>
      <div className="evidence-controls">
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search evidence" />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="evidence-list">
        {filtered.map((item) => (
          <button key={item.id} className="evidence-card" onClick={() => setActive(item)}>
            <h4>{item.title}</h4>
            <p>{item.category} · {item.year}</p>
            <small>{item.confidence} confidence</small>
          </button>
        ))}
      </div>
      {active && (
        <div className="evidence-modal" onClick={() => setActive(null)}>
          <article onClick={(e) => e.stopPropagation()}>
            <h4>{active.title}</h4>
            <p>{active.whatItProves}</p>
            <p>Source type: {active.sourceType}</p>
            <a href={active.sourceUrl} target="_blank" rel="noreferrer">Source link placeholder</a>
          </article>
        </div>
      )}
    </aside>
  );
}
