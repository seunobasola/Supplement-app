/** One suggested supplement, with its timing, explanation and the rules that triggered it. */
export default function SupplementCard({ item }) {
  return (
    <article className={`card supplement${item.alreadyTaking ? ' supplement--taking' : ''}`}>
      <header className="supplement__head">
        <h4 className="supplement__name">{item.name}</h4>
        {item.alreadyTaking && <span className="badge">Already taking</span>}
      </header>
      <p className="supplement__timing">
        <span className="supplement__label">When</span> {item.timing}
      </p>
      <p>{item.about}</p>

      <details className="supplement__why">
        <summary>Why this was suggested</summary>
        <ul>
          {item.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </details>

      <ul className="supplement__notes">
        {item.alreadyTaking && <li>This is already part of your routine, so there is no need to add more.</li>}
        {item.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </article>
  );
}
