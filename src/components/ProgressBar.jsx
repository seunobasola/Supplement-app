import { STEPS } from '../data/questions.js';

/**
 * Shows how far through the questionnaire the user is. Steps already
 * reached are buttons, so people can jump back to revise an answer.
 */
export default function ProgressBar({ stepIndex, furthestStep, onGoToStep }) {
  const total = STEPS.length;
  const percent = Math.round(((stepIndex + 1) / total) * 100);

  return (
    <nav className="progress" aria-label="Questionnaire progress">
      <div className="progress__meta">
        <span className="progress__count">
          Step {stepIndex + 1} of {total}
        </span>
        <span className="progress__percent" aria-hidden="true">
          {percent}%
        </span>
      </div>
      <div
        className="progress__track"
        role="progressbar"
        aria-label="Questionnaire completion"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={stepIndex + 1}
        aria-valuetext={`Step ${stepIndex + 1} of ${total}`}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
      <ol className="progress__steps">
        {STEPS.map((step, i) => {
          const state = i === stepIndex ? 'current' : i <= furthestStep ? 'reached' : 'upcoming';
          const label = (
            <>
              <span className="progress__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="progress__label">{step.title}</span>
            </>
          );
          return (
            <li key={step.id} className={`progress__step progress__step--${state}`}>
              {state === 'reached' ? (
                <button type="button" className="progress__btn" onClick={() => onGoToStep(i)}>
                  {label}
                  <span className="visually-hidden"> (go to this step)</span>
                </button>
              ) : (
                <span className="progress__btn" aria-current={state === 'current' ? 'step' : undefined}>
                  {label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
