import { describe, expect, it } from 'vitest';
import { buildRoutine, professionalReviewReasons } from './recommend.js';
import { validateQuestion } from './validate.js';
import { STEPS } from '../data/questions.js';

const base = {
  goals: ['general'],
  age: '31-50',
  sun: 'often',
  diet: 'omnivore',
  fish: 'often',
  current: ['none'],
  health: ['none'],
};

const ids = (answers) => buildRoutine(answers).items.map((i) => i.id);

describe('professional review', () => {
  it('is not needed when nothing applies', () => {
    expect(professionalReviewReasons(base)).toEqual([]);
  });

  it.each(['pregnant', 'breastfeeding', 'medication', 'condition'])('is triggered by %s', (flag) => {
    expect(professionalReviewReasons({ ...base, health: [flag] })).toHaveLength(1);
  });

  it('is triggered for under-18s', () => {
    expect(professionalReviewReasons({ ...base, age: 'under18' })).toHaveLength(1);
  });
});

describe('routine rules', () => {
  it('suggests only a multivitamin for a well-covered general-wellbeing profile', () => {
    expect(ids(base)).toEqual(['multivitamin']);
  });

  it('suggests B12 for vegans and calls omega-3 algae oil', () => {
    const routine = buildRoutine({ ...base, diet: 'vegan', fish: 'rarely' });
    expect(routine.items.map((i) => i.id)).toContain('b12');
    expect(routine.items.find((i) => i.id === 'omega3').name).toBe('Omega-3 (algae oil)');
  });

  it('suggests vitamin D for low sun and calcium for vegan bone health', () => {
    const r = ids({ ...base, goals: ['bones'], sun: 'rarely', diet: 'vegan' });
    expect(r).toEqual(expect.arrayContaining(['vitaminD', 'calcium', 'b12']));
  });

  it('marks supplements already taken', () => {
    const routine = buildRoutine({ ...base, goals: ['sleep'], current: ['magnesium'] });
    expect(routine.items.find((i) => i.id === 'magnesium').alreadyTaking).toBe(true);
  });

  it('never suggests iron directly, only a conversation', () => {
    const routine = buildRoutine({ ...base, goals: ['energy'] });
    expect(routine.items.map((i) => i.id)).not.toContain('iron');
    expect(routine.discuss[0].title).toMatch(/iron/i);
  });

  it('gives a reason for every suggestion and no dosages', () => {
    const routine = buildRoutine({ ...base, goals: ['muscle', 'heart', 'digestion'], sun: 'rarely', diet: 'vegetarian', fish: 'rarely' });
    for (const item of routine.items) {
      expect(item.reasons.length).toBeGreaterThan(0);
      expect(JSON.stringify(item)).not.toMatch(/\d+\s?(mg|mcg|µg|iu|g)\b/i);
    }
  });
});

describe('validation', () => {
  const goals = STEPS[0].questions[0];
  it('requires at least one goal and allows at most three', () => {
    expect(validateQuestion(goals, [])).toBe(goals.errorMin);
    expect(validateQuestion(goals, ['a', 'b', 'c'])).toBeNull();
    expect(validateQuestion(goals, ['a', 'b', 'c', 'd'])).toBe(goals.errorMax);
  });
});
