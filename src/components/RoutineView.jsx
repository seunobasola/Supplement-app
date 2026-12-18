import { SLOTS } from '../logic/recommend.js';
import AnswerSummary from './AnswerSummary.jsx';
import DayCarousel from './DayCarousel.jsx';
import Notice from './Notice.jsx';
import ScreenHeading from './ScreenHeading.jsx';
import SupplementCard from './SupplementCard.jsx';

/** The generated routine, grouped by time of day. */
export default function RoutineView({ routine, answers, focusHeading }) {
  const { items, discuss, habits, guidance } = routine;
  const newCount = items.filter((i) => !i.alreadyTaking).length;
  const takingCount = items.length - newCount;
  const plural = (n) => (n === 1 ? '1 supplement' : `${n} supplements`);
  const slots = SLOTS.map((slot) => ({ ...slot, items: items.filter((i) => i.slot === slot.id) })).filter(
    (s) => s.items.length,
  );

  return (
    <>
      <ScreenHeading id="results-heading" eyebrow="Side B · Your mix" focusOnMount={focusHeading}>
        Your suggested routine
      </ScreenHeading>
      <p className="lede">
        {!items.length &&
          'Based on your answers, nothing stands out as a clear gap. A varied diet may already cover what you need.'}
        {items.length > 0 && newCount > 0 &&
          `Based on your answers, ${plural(newCount)} may be worth considering${takingCount ? `, alongside ${takingCount === 1 ? 'one' : takingCount} you already take` : ''}. Everything is arranged by time of day.`}
        {items.length > 0 && newCount === 0 &&
          'Based on your answers, what you already take covers the suggestions from our rules. Below is how it fits into your day.'}
      </p>

      <Notice tone="warning" title="General information, not medical advice">
        <p>
          These suggestions come from simple rules, not a health assessment. They do not diagnose anything or
          guarantee any result. Check with a qualified healthcare professional before starting a supplement,
          and follow the amount on the product label.
        </p>
      </Notice>

      {items.length > 0 && <DayCarousel items={items} />}

      {slots.length > 0 && (
        <section className="routine" aria-labelledby="routine-heading">
          <h2 id="routine-heading">Your routine in detail</h2>
          <ol className="timeline">
            {slots.map((slot) => (
              <li key={slot.id} className={`timeline__slot timeline__slot--${slot.id}`}>
                <h3 className="timeline__label">
                  {slot.label}
                  <span className="timeline__note">{slot.note}</span>
                </h3>
                <div className="card-grid">
                  {slot.items.map((item) => (
                    <SupplementCard key={item.id} item={item} />
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <div className="two-col">
        <section className="card" aria-labelledby="guidance-heading">
          <h2 id="guidance-heading">Timing tips</h2>
          <ul className="check-list">
            {guidance.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </section>

        {habits.length > 0 && (
          <section className="card" aria-labelledby="habits-heading">
            <h2 id="habits-heading">Food and habits come first</h2>
            <ul className="check-list">
              {habits.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {discuss.length > 0 && (
        <section className="card card--accent" aria-labelledby="discuss-heading">
          <h2 id="discuss-heading">Worth asking a professional about</h2>
          <dl className="discuss">
            {discuss.map((d) => (
              <div key={d.title}>
                <dt>{d.title}</dt>
                <dd>{d.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <details className="card answers-recap">
        <summary>
          <h2>Your answers</h2>
        </summary>
        <AnswerSummary answers={answers} />
      </details>
    </>
  );
}
