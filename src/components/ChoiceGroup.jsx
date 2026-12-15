import { forwardRef } from 'react';

/** Work out the new value of a multi-select after toggling one option. */
function toggleMulti(question, current = [], option, checked) {
  if (option.exclusive) return checked ? [option.value] : [];
  const exclusiveValues = question.options.filter((o) => o.exclusive).map((o) => o.value);
  const withoutExclusive = current.filter((v) => !exclusiveValues.includes(v));
  return checked
    ? [...withoutExclusive, option.value]
    : withoutExclusive.filter((v) => v !== option.value);
}

/**
 * One question as an accessible fieldset of radio buttons (single) or
 * checkboxes (multi), shown as large, clickable cards.
 */
const ChoiceGroup = forwardRef(function ChoiceGroup({ question, value, onChange, error }, ref) {
  const isMulti = question.type === 'multi';
  const hintId = `${question.id}-hint`;
  const errorId = `${question.id}-error`;
  const countId = `${question.id}-count`;
  const selected = isMulti ? value ?? [] : value;
  const describedBy = [question.hint && hintId, isMulti && question.max && countId, error && errorId]
    .filter(Boolean)
    .join(' ');

  return (
    <fieldset
      ref={ref}
      tabIndex={-1}
      className={`choice-group${error ? ' choice-group--error' : ''}`}
      aria-describedby={describedBy || undefined}
    >
      <legend className="choice-group__legend">{question.label}</legend>
      {question.hint && (
        <p id={hintId} className="choice-group__hint">
          {question.hint}
        </p>
      )}

      <div className={`choice-grid${question.options.length > 5 ? ' choice-grid--wide' : ''}`}>
        {question.options.map((option) => {
          const inputId = `${question.id}-${option.value}`;
          const descId = option.description ? `${inputId}-desc` : undefined;
          const checked = isMulti ? selected.includes(option.value) : selected === option.value;
          return (
            <label key={option.value} htmlFor={inputId} className={`choice${option.exclusive ? ' choice--exclusive' : ''}`}>
              <input
                id={inputId}
                type={isMulti ? 'checkbox' : 'radio'}
                name={question.id}
                value={option.value}
                checked={checked}
                aria-describedby={descId}
                aria-invalid={error ? true : undefined}
                onChange={(e) =>
                  onChange(isMulti ? toggleMulti(question, selected, option, e.target.checked) : option.value)
                }
              />
              <span className="choice__mark" aria-hidden="true" />
              <span className="choice__text">
                <span className="choice__label">{option.label}</span>
                {option.description && (
                  <span id={descId} className="choice__desc">
                    {option.description}
                  </span>
                )}
              </span>
            </label>
          );
        })}
      </div>

      {isMulti && question.max && (
        <p id={countId} className="choice-group__count" aria-live="polite">
          {selected.length} of {question.max} selected
        </p>
      )}
      <p id={errorId} className="field-error" aria-live="assertive">
        {error && (
          <>
            <span aria-hidden="true">⚠ </span>
            {error}
          </>
        )}
      </p>
    </fieldset>
  );
});

export default ChoiceGroup;
