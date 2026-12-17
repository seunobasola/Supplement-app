import { useRef, useState } from 'react';
import { STEPS } from '../data/questions.js';
import { validateQuestion, validateStep } from '../logic/validate.js';
import Button from './Button.jsx';
import ChoiceGroup from './ChoiceGroup.jsx';
import ProgressBar from './ProgressBar.jsx';
import ScreenHeading from './ScreenHeading.jsx';

export default function Questionnaire({
  stepIndex,
  furthestStep,
  answers,
  onAnswer,
  onNext,
  onBack,
  onGoToStep,
  focusHeading,
}) {
  const step = STEPS[stepIndex];
  const isLast = stepIndex === STEPS.length - 1;

  return (
    <section className="screen quiz" aria-labelledby={`${step.id}-heading`}>
      <ProgressBar stepIndex={stepIndex} furthestStep={furthestStep} onGoToStep={onGoToStep} />
      {/* key: remount per step so errors reset and focus moves to the new heading */}
      <StepForm
        key={step.id}
        step={step}
        stepIndex={stepIndex}
        isLast={isLast}
        answers={answers}
        onAnswer={onAnswer}
        onNext={onNext}
        onBack={onBack}
        focusHeading={focusHeading}
      />
    </section>
  );
}

function StepForm({ step, stepIndex, isLast, answers, onAnswer, onNext, onBack, focusHeading }) {
  const [errors, setErrors] = useState({});
  const fieldRefs = useRef({});

  function handleChange(question, value) {
    onAnswer(question.id, value);
    // Once an error is showing, update it live so it clears as soon as it is fixed.
    if (errors[question.id]) {
      setErrors((prev) => ({ ...prev, [question.id]: validateQuestion(question, value) }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateStep(step, answers);
    setErrors(found);
    const firstInvalid = step.questions.find((q) => found[q.id]);
    if (firstInvalid) {
      fieldRefs.current[firstInvalid.id]?.focus();
      return;
    }
    onNext();
  }

  return (
    <form className="step-form" onSubmit={handleSubmit} noValidate>
      <ScreenHeading
        id={`${step.id}-heading`}
        eyebrow={`Track ${String(stepIndex + 1).padStart(2, '0')}`}
        focusOnMount={focusHeading}
      >
        {step.title}
      </ScreenHeading>
      {step.intro && <p className="lede">{step.intro}</p>}

      {step.questions.map((q) => (
        <ChoiceGroup
          key={q.id}
          ref={(el) => (fieldRefs.current[q.id] = el)}
          question={q}
          value={answers[q.id]}
          error={errors[q.id]}
          onChange={(value) => handleChange(q, value)}
        />
      ))}

      <div className="actions actions--split">
        <Button variant="secondary" onClick={onBack}>
          <span className="arrow arrow--back" aria-hidden="true">←</span>
          {stepIndex === 0 ? 'Back to start' : 'Back'}
        </Button>
        <Button type="submit">
          {isLast ? 'See my routine' : 'Next'}
          <span className="arrow arrow--forward" aria-hidden="true">→</span>
        </Button>
      </div>
    </form>
  );
}
