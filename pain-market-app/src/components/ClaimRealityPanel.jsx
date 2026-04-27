export default function ClaimRealityPanel({ claims, onSelect }) {
  return (
    <section className="claim-panel">
      <h3>Claim vs. Reality</h3>
      {claims.map((c) => (
        <button key={c.id} className="claim-row" onClick={() => onSelect?.(c)}>
          <div>
            <small>Marketing claim</small>
            <p>{c.marketingClaim}</p>
          </div>
          <span>→</span>
          <div>
            <small>Public outcome</small>
            <p>{c.publicHealthOutcome}</p>
          </div>
        </button>
      ))}
    </section>
  );
}
