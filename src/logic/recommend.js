/**
 * Transparent recommendation rules.
 *
 * Everything here is plain, readable logic: each rule looks at the answers
 * and, if it applies, gives a human-readable reason. The results page shows
 * those reasons, so people can see exactly why something was suggested.
 *
 * No dosages are given on purpose: people are pointed to the product label
 * and a healthcare professional instead.
 */

const has = (list, value) => Array.isArray(list) && list.includes(value);
const isPlantBased = (a) => a.diet === 'vegan' || a.diet === 'vegetarian';
const isOver50 = (a) => a.age === '51-65' || a.age === '65plus';

/** Answers that mean an automated routine is not appropriate. */
const REVIEW_REASONS = {
  pregnant: 'You are pregnant or trying to conceive.',
  breastfeeding: 'You are breastfeeding.',
  medication: 'You take prescription medication, and some supplements interact with medicines.',
  condition: 'You live with a diagnosed medical condition.',
};

export function professionalReviewReasons(answers) {
  const reasons = [];
  if (answers.age === 'under18') {
    reasons.push('You are under 18, and supplement needs differ for young people.');
  }
  for (const [key, text] of Object.entries(REVIEW_REASONS)) {
    if (has(answers.health, key)) reasons.push(text);
  }
  return reasons;
}

/** Time-of-day slots, in the order they appear on the results page. */
export const SLOTS = [
  { id: 'morning', label: 'Morning', note: 'With or after breakfast' },
  { id: 'meal', label: 'With a main meal', note: 'Lunch or dinner, whichever is larger' },
  { id: 'activity', label: 'Around activity', note: 'On days you train' },
  { id: 'evening', label: 'Evening', note: 'With dinner or a little before bed' },
];

export const CATALOG = {
  multivitamin: {
    name: 'Multivitamin and mineral',
    slot: 'morning',
    timing: 'With breakfast. Food helps absorption and makes it easier on the stomach.',
    about:
      'A broad safety net for small gaps across many vitamins and minerals. It does not replace a varied diet.',
    caution: 'Read the label so you do not double up with any single-nutrient supplements.',
  },
  b12: {
    name: 'Vitamin B12',
    slot: 'morning',
    timing: 'Morning, with or without food.',
    about:
      'B12 contributes to normal energy metabolism and nerve function. It is found almost only in animal foods and fortified products.',
    caution: 'Check how much your multivitamin already provides.',
  },
  probiotic: {
    name: 'Probiotic',
    slot: 'morning',
    timing: 'Follow the product label. Many are taken with or just before breakfast.',
    about:
      'Live cultures may support digestive comfort for some people. Effects depend on the strain and the evidence is mixed, so treat it as a trial.',
    caution: 'Stop and seek advice if symptoms continue or get worse.',
  },
  vitaminD: {
    name: 'Vitamin D',
    slot: 'meal',
    timing: 'With a meal that contains some fat, as vitamin D is fat-soluble.',
    about:
      'Vitamin D supports normal bones, muscles and immune function. The body makes it from sunlight, so many people run low when they get little sun.',
    caution:
      'Vitamin D can build up in the body. Stay within the label amount and count any vitamin D in your multivitamin.',
  },
  omega3: {
    name: 'Omega-3 (fish or algae oil)',
    slot: 'meal',
    timing: 'With a meal, which helps absorption and reduces any fishy aftertaste.',
    about:
      'The omega-3 fats EPA and DHA contribute to normal heart and brain function. Oily fish is the main food source.',
    caution: 'Omega-3 can affect bleeding. Mention it to a professional before any surgery or procedure.',
  },
  calcium: {
    name: 'Calcium',
    slot: 'meal',
    timing: 'With a meal, at a different time of day from any iron supplement.',
    about:
      'Calcium is needed for normal bones and teeth. A supplement only helps if your diet falls short, and fortified foods can cover much of it.',
    caution: 'More is not better. Get as much as you can from food and keep supplement amounts modest.',
  },
  protein: {
    name: 'Protein (food first, powder if needed)',
    slot: 'activity',
    timing: 'Within a couple of hours after training, or spread across your meals.',
    about:
      'Protein supports muscle maintenance and repair. Most people can meet their needs from food; a powder is simply a convenience.',
    caution: 'If you compete in sport, choose a product that is tested by an independent third party.',
  },
  magnesium: {
    name: 'Magnesium',
    slot: 'evening',
    timing: 'Evening, with food. Some people find it fits well into a wind-down routine.',
    about:
      'Magnesium contributes to normal muscle function and to reducing tiredness. Nuts, seeds, whole grains and leafy greens are good food sources.',
    caution: 'Higher amounts can upset digestion. Stick to the label amount.',
  },
};

/**
 * Each rule: [supplement id, test(answers) -> reason string or false].
 * A supplement is suggested if any of its rules apply.
 */
export const RULES = [
  ['multivitamin', (a) => has(a.goals, 'general') && 'General wellbeing is one of your goals.'],
  ['multivitamin', (a) => has(a.goals, 'energy') && 'Everyday energy is one of your goals, and small gaps across several nutrients can add up.'],
  ['multivitamin', (a) => has(a.goals, 'immunity') && 'Immune support is one of your goals, and several vitamins and minerals play a part in it.'],

  ['b12', (a) => isPlantBased(a) && 'You eat a vegetarian or vegan diet, and B12 comes mostly from animal foods.'],
  ['b12', (a) => isOver50(a) && 'The body absorbs B12 from food less well after about age 50.'],

  ['vitaminD', (a) => a.sun === 'rarely' && 'You rarely spend time outdoors in daylight.'],
  ['vitaminD', (a) => a.sun === 'sometimes' && 'You get only some daylight in a typical week.'],
  ['vitaminD', (a) => has(a.goals, 'bones') && 'Bone health is one of your goals.'],
  ['vitaminD', (a) => has(a.goals, 'immunity') && 'Immune support is one of your goals.'],

  ['omega3', (a) => has(a.goals, 'heart') && 'Heart health is one of your goals.'],
  ['omega3', (a) => has(a.goals, 'focus') && 'Focus and brain health is one of your goals.'],
  ['omega3', (a) => a.fish === 'rarely' && 'You rarely eat oily fish, the main food source of omega-3.'],

  ['calcium', (a) => has(a.goals, 'bones') && a.diet === 'vegan' && 'Bone health is a goal and you eat a vegan diet, which leaves out dairy, a major calcium source.'],

  ['protein', (a) => has(a.goals, 'muscle') && 'Muscle and recovery is one of your goals.'],

  ['magnesium', (a) => has(a.goals, 'sleep') && 'Sleep and relaxation is one of your goals.'],
  ['magnesium', (a) => has(a.goals, 'muscle') && 'Muscle and recovery is one of your goals.'],

  ['probiotic', (a) => has(a.goals, 'digestion') && 'Digestive comfort is one of your goals.'],
];

/** Things to talk through with a professional rather than add on your own. */
const DISCUSS_RULES = [
  (a) =>
    has(a.goals, 'energy') && {
      title: 'Ask about checking your iron levels',
      text:
        'Ongoing tiredness has many possible causes, low iron among them. Too much iron is harmful, so a blood test should come before any iron supplement.',
    },
  (a) =>
    has(a.current, 'iron') && {
      title: 'Review the iron you already take',
      text:
        'Iron is best taken only when a professional has confirmed you need it. Keep it a couple of hours apart from calcium, tea and coffee.',
    },
  (a) =>
    a.diet === 'vegan' && {
      title: 'Ask about iodine',
      text:
        'Iodine comes mainly from dairy and seafood. If you eat neither, ask whether iodised salt or a supplement makes sense for you.',
    },
  (a) =>
    has(a.current, 'other') && {
      title: 'Check your other supplements',
      text:
        'You take something not listed here. Compare its label with this routine so nothing doubles up.',
    },
];

/** Food and lifestyle habits that matter as much as any supplement. */
const HABITS = {
  energy: 'Regular meals, enough water and consistent sleep make the biggest difference to day-to-day energy.',
  immunity: 'Colourful fruit and vegetables, good sleep and regular movement all support normal immune function.',
  bones: 'Weight-bearing exercise such as walking, dancing or strength training helps keep bones strong.',
  sleep: 'A steady bedtime, a dark, cool room and less caffeine after midday usually help more than any supplement.',
  heart: 'Plenty of fibre, less salt and regular activity are the foundations of heart health.',
  muscle: 'Spread protein across your meals and leave time for rest days between hard sessions.',
  focus: 'Sleep, hydration and short breaks away from screens all support concentration.',
  digestion: 'Fibre from whole grains, beans and vegetables, plus enough water, supports regular digestion.',
  general: 'A varied, mostly whole-food diet covers most needs. Supplements fill gaps rather than replace food.',
};

/**
 * Build a routine from the answers.
 * Returns { items, discuss, habits, guidance }.
 */
export function buildRoutine(answers) {
  const reasonsById = new Map();
  for (const [id, test] of RULES) {
    const reason = test(answers);
    if (reason) {
      if (!reasonsById.has(id)) reasonsById.set(id, []);
      reasonsById.get(id).push(reason);
    }
  }

  const takingMulti = has(answers.current, 'multivitamin');
  const items = [...reasonsById.entries()].map(([id, reasons]) => {
    const base = CATALOG[id];
    const item = {
      id,
      ...base,
      reasons,
      alreadyTaking: has(answers.current, id),
      notes: [base.caution],
    };
    if (id === 'omega3' && isPlantBased(answers)) {
      item.name = 'Omega-3 (algae oil)';
      item.notes.push('Algae-based omega-3 suits vegetarian and vegan diets.');
    }
    if (takingMulti && (id === 'vitaminD' || id === 'b12')) {
      item.notes.push('Your multivitamin may already contain some of this. Check its label first.');
    }
    return item;
  });

  // Keep a stable order: by slot, then by catalog order.
  const catalogOrder = Object.keys(CATALOG);
  const slotOrder = SLOTS.map((s) => s.id);
  items.sort(
    (x, y) =>
      slotOrder.indexOf(x.slot) - slotOrder.indexOf(y.slot) ||
      catalogOrder.indexOf(x.id) - catalogOrder.indexOf(y.id),
  );

  const discuss = DISCUSS_RULES.map((rule) => rule(answers)).filter(Boolean);
  const habits = (answers.goals ?? []).map((g) => HABITS[g]).filter(Boolean);

  const guidance = [
    'Start one new supplement at a time, a week or two apart, so you can notice how each one suits you.',
    'Pick a consistent time and link it to a daily habit, such as breakfast or brushing your teeth.',
    'Follow the amount on the product label and never take more than it states.',
    'Choose products that are tested by an independent third party where you can.',
  ];
  if (items.some((i) => i.id === 'vitaminD')) {
    guidance.splice(2, 0, 'Fat-soluble vitamins such as vitamin D are best taken with a meal that contains some fat.');
  }
  if (items.some((i) => i.id === 'calcium') || has(answers.current, 'iron')) {
    guidance.splice(2, 0, 'Keep calcium and iron a couple of hours apart, as they compete for absorption.');
  }

  return { items, discuss, habits, guidance };
}
