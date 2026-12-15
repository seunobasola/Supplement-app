import { useMemo } from 'react';
import { buildRoutine, professionalReviewReasons } from '../logic/recommend.js';
import Button from './Button.jsx';
import ProfessionalReview from './ProfessionalReview.jsx';
import RoutineView from './RoutineView.jsx';

/** Chooses between a personalised routine and a professional-review message. */
export default function Results({ answers, onEdit, onRestart, focusHeading }) {
  const reviewReasons = useMemo(() => professionalReviewReasons(answers), [answers]);
  const routine = useMemo(() => (reviewReasons.length ? null : buildRoutine(answers)), [answers, reviewReasons]);

  return (
    <section className="screen results" aria-labelledby="results-heading">
      {routine ? (
        <RoutineView routine={routine} answers={answers} focusHeading={focusHeading} />
      ) : (
        <ProfessionalReview reasons={reviewReasons} answers={answers} focusHeading={focusHeading} />
      )}

      <div className="actions actions--split results__actions">
        <Button variant="secondary" onClick={onEdit}>
          <span aria-hidden="true">← </span>Revise my answers
        </Button>
        <Button onClick={onRestart}>
          <span aria-hidden="true">↺ </span>Start over
        </Button>
      </div>
    </section>
  );
}
