/** Return an error message for one question, or null if the answer is valid. */
export function validateQuestion(question, value) {
  const count = question.type === 'multi' ? (value ?? []).length : value ? 1 : 0;
  if (question.min && count < question.min) return question.errorMin;
  if (question.max && count > question.max) return question.errorMax;
  return null;
}

/** Return { questionId: message } for every invalid question in a step. */
export function validateStep(step, answers) {
  const errors = {};
  for (const q of step.questions) {
    const error = validateQuestion(q, answers[q.id]);
    if (error) errors[q.id] = error;
  }
  return errors;
}
