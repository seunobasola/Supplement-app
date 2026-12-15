import { optionLabel } from '../data/questions.js';

const ROWS = [
  { id: 'goals', label: 'Goals' },
  { id: 'age', label: 'Age' },
  { id: 'sun', label: 'Daylight' },
  { id: 'diet', label: 'Diet' },
  { id: 'fish', label: 'Oily fish' },
  { id: 'current', label: 'Already taking' },
  { id: 'health', label: 'Health check' },
];

/** A compact recap of the answers, as a description list. */
export default function AnswerSummary({ answers, only }) {
  const rows = only ? ROWS.filter((r) => only.includes(r.id)) : ROWS;
  return (
    <dl className="summary">
      {rows.map(({ id, label }) => {
        const value = answers[id];
        const values = Array.isArray(value) ? value : value ? [value] : [];
        return (
          <div key={id} className="summary__row">
            <dt>{label}</dt>
            <dd>
              {values.length ? (
                <ul className="tags">
                  {values.map((v) => (
                    <li key={v} className="tag">
                      {optionLabel(id, v)}
                    </li>
                  ))}
                </ul>
              ) : (
                'Not answered'
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
