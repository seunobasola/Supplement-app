import Link from 'next/link';
import { STEPS } from '../../data/questions.js';
import Notice from '../../components/Notice.jsx';

export const metadata = {
  title: 'How it works',
  description:
    'The five questionnaire steps Supplement-app uses to suggest a general supplement routine, and what happens after you answer them.',
};

const pad = (n) => String(n).padStart(2, '0');

/** Option labels for a step, for the "What we ask" summary. */
function askedAbout(step) {
  return step.questions.map((q) => ({
    id: q.id,
    label: q.label,
    options: q.options.filter((o) => !o.exclusive).map((o) => o.label),
  }));
}

const AFTER = [
  {
    tag: 'Result A',
    title: 'You get a suggested routine',
    text: 'Suggestions are grouped by time of day, with when to take each one and a short explanation. Each card shows the exact rule that led to it, so nothing is a black box.',
  },
  {
    tag: 'Result B',
    title: 'Or a professional-review message',
    text: 'If you are under 18, pregnant, breastfeeding, taking prescription medication or living with a medical condition, we do not generate a routine. You get a checklist to take to a professional instead.',
  },
  {
    tag: 'Then',
    title: 'You check it with a professional',
    text: 'Take your results to a doctor, pharmacist or registered dietitian before starting anything. They can confirm what suits you, how much to take and whether a blood test makes sense first.',
  },
];

const NEVER = [
  'Diagnose a condition or promise a health result',
  'Give dosages: always follow the product label and professional advice',
  'Store or send your answers: they stay in your browser tab and vanish when you close it',
  'Replace a prescription: this is educational information, not medical advice',
];

export default function HowItWorksPage() {
  return (
    <article className="screen how" aria-labelledby="how-heading">
      <p>
        <Link href="/" className="back-link">
          <span className="arrow arrow--back" aria-hidden="true">←</span>Back to start
        </Link>
      </p>

      <div className="screen-heading">
        <p className="eyebrow" aria-hidden="true">
          Liner notes
        </p>
        <h1 id="how-heading">How Supplement-app works</h1>
      </div>
      <p className="lede">
        Five short steps, about two minutes in total. Your answers go through a set of simple, published rules
        and come back as a suggested routine that you can talk through with a professional.
      </p>

      <Notice title="A suggestion, not a prescription">
        <p>
          Supplement-app does not prescribe anything. It gives general educational information to help you
          have a better-informed conversation with a qualified healthcare professional.
        </p>
      </Notice>

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading">The five steps</h2>
        <ol className="how-steps">
          {STEPS.map((step, i) => (
            <li key={step.id} className="card how-step">
              <span className="how-step__num" aria-hidden="true">
                {pad(i + 1)}
              </span>
              <div className="how-step__body">
                <h3>
                  <span className="visually-hidden">Step {i + 1}: </span>
                  {step.shortTitle}
                </h3>
                <h4 className="how-step__label">What we ask</h4>
                <ul className="how-step__asks">
                  {askedAbout(step).map((q) => (
                    <li key={q.id}>
                      <strong>{q.label}</strong>
                      <ul className="tags">
                        {q.options.map((o) => (
                          <li key={o} className="tag">
                            {o}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
                <h4 className="how-step__label">Why it matters</h4>
                <p>{step.why}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="after-heading">
        <h2 id="after-heading">What happens next</h2>
        <ol className="how-after">
          {AFTER.map((item) => (
            <li key={item.title} className="card">
              <span className="how-after__tag" aria-hidden="true">
                {item.tag}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="card card--accent" aria-labelledby="never-heading">
        <h2 id="never-heading">What Supplement-app never does</h2>
        <ul className="check-list">
          {NEVER.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </section>

      <div className="actions actions--split">
        <Link href="/" className="btn btn--secondary">
          <span className="arrow arrow--back" aria-hidden="true">←</span>Back to start
        </Link>
        <Link href="/#start" className="btn btn--primary">
          Start the questionnaire<span className="arrow arrow--forward" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
