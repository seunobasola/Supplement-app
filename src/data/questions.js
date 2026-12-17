/**
 * The questionnaire, as data. Each step is one screen and holds one or more
 * questions. Answers are stored by question id:
 *   single -> a string, multi -> an array of strings.
 *
 * An option marked `exclusive` (such as "None") clears every other choice
 * when picked, and is cleared when any other choice is picked.
 */
export const STEPS = [
  {
    id: 'goals',
    title: 'What are you aiming for?',
    shortTitle: 'Your goals',
    intro: 'Pick the areas you would most like a routine to support.',
    why: 'Your goals decide which nutrients we look at first. Limiting you to three keeps the routine short and focused, rather than a long list of pills.',
    questions: [
      {
        id: 'goals',
        type: 'multi',
        label: 'Your wellness goals',
        hint: 'Choose between 1 and 3.',
        min: 1,
        max: 3,
        errorMin: 'Choose at least one goal to continue.',
        errorMax: 'Choose no more than 3 goals, so your routine stays focused.',
        options: [
          { value: 'energy', label: 'Everyday energy' },
          { value: 'immunity', label: 'Immune support' },
          { value: 'bones', label: 'Bone health' },
          { value: 'sleep', label: 'Sleep and relaxation' },
          { value: 'heart', label: 'Heart health' },
          { value: 'muscle', label: 'Muscle and recovery' },
          { value: 'focus', label: 'Focus and brain health' },
          { value: 'digestion', label: 'Digestive comfort' },
          { value: 'general', label: 'General wellbeing' },
        ],
      },
    ],
  },
  {
    id: 'about',
    title: 'A little about you',
    shortTitle: 'About you',
    intro: 'Age and sunlight change which nutrients people tend to run short of.',
    why: 'The body makes vitamin D from sunlight, so limited daylight can leave a gap. After about 50, the body absorbs vitamin B12 from food less well. Under-18s are referred to a professional, because their needs differ.',
    questions: [
      {
        id: 'age',
        type: 'single',
        label: 'Your age range',
        min: 1,
        errorMin: 'Choose your age range to continue.',
        options: [
          { value: 'under18', label: 'Under 18' },
          { value: '18-30', label: '18 to 30' },
          { value: '31-50', label: '31 to 50' },
          { value: '51-65', label: '51 to 65' },
          { value: '65plus', label: 'Over 65' },
        ],
      },
      {
        id: 'sun',
        type: 'single',
        label: 'How much time do you spend outdoors in daylight?',
        hint: 'Think about a typical week, with skin uncovered and no high-SPF sunscreen.',
        min: 1,
        errorMin: 'Choose how much daylight you usually get.',
        options: [
          { value: 'rarely', label: 'Rarely', description: 'Mostly indoors, or usually covered up' },
          { value: 'sometimes', label: 'Sometimes', description: 'A few short spells a week' },
          { value: 'often', label: 'Often', description: 'Most days, for 20 minutes or more' },
        ],
      },
    ],
  },
  {
    id: 'diet',
    title: 'How do you eat?',
    shortTitle: 'Your diet',
    intro: 'Some eating patterns leave predictable gaps that are easy to cover.',
    why: 'Some nutrients come mostly from particular foods: B12 from animal foods, omega-3 from oily fish, calcium largely from dairy. Knowing how you eat shows where a gap is likely.',
    questions: [
      {
        id: 'diet',
        type: 'single',
        label: 'Your usual diet',
        min: 1,
        errorMin: 'Choose the diet that fits you best.',
        options: [
          { value: 'omnivore', label: 'I eat most foods', description: 'Including meat, fish, eggs and dairy' },
          { value: 'pescatarian', label: 'Pescatarian', description: 'Fish, but no meat' },
          { value: 'vegetarian', label: 'Vegetarian', description: 'No meat or fish' },
          { value: 'vegan', label: 'Vegan', description: 'No animal products' },
          { value: 'lowcarb', label: 'Low-carb or keto' },
        ],
      },
      {
        id: 'fish',
        type: 'single',
        label: 'How often do you eat oily fish?',
        hint: 'For example salmon, mackerel, sardines or trout.',
        min: 1,
        errorMin: 'Choose how often you eat oily fish.',
        options: [
          { value: 'rarely', label: 'Rarely or never' },
          { value: 'sometimes', label: 'About once a week' },
          { value: 'often', label: 'Twice a week or more' },
        ],
      },
    ],
  },
  {
    id: 'current',
    title: 'What do you take already?',
    shortTitle: 'Current supplements',
    intro: 'So we avoid doubling up on anything already in your routine.',
    why: 'Taking the same nutrient from two products is an easy way to take more than you need. Anything you already take is marked on your results, with a reminder to check labels for overlap.',
    questions: [
      {
        id: 'current',
        type: 'multi',
        label: 'Supplements you take now',
        hint: 'Select all that apply, or "None".',
        min: 1,
        errorMin: 'Select the supplements you take, or choose "None".',
        options: [
          { value: 'multivitamin', label: 'Multivitamin' },
          { value: 'vitaminD', label: 'Vitamin D' },
          { value: 'b12', label: 'Vitamin B12' },
          { value: 'omega3', label: 'Omega-3 / fish oil' },
          { value: 'magnesium', label: 'Magnesium' },
          { value: 'calcium', label: 'Calcium' },
          { value: 'iron', label: 'Iron' },
          { value: 'protein', label: 'Protein powder' },
          { value: 'probiotic', label: 'Probiotic' },
          { value: 'other', label: 'Something else' },
          { value: 'none', label: 'None', exclusive: true },
        ],
      },
    ],
  },
  {
    id: 'health',
    title: 'A quick health check',
    shortTitle: 'Health check',
    why: 'Pregnancy, breastfeeding, prescription medicines and medical conditions can all change what is safe. If any apply, we show a professional-review message instead of a routine.',
    intro:
      'Some situations need a professional to look at supplements with you. If any of these apply, we will not generate an automated routine.',
    questions: [
      {
        id: 'health',
        type: 'multi',
        label: 'Do any of these apply to you?',
        hint: 'Select all that apply, or "None of these".',
        min: 1,
        errorMin: 'Select anything that applies, or choose "None of these".',
        options: [
          { value: 'pregnant', label: 'Pregnant or trying to conceive' },
          { value: 'breastfeeding', label: 'Breastfeeding' },
          {
            value: 'medication',
            label: 'Taking prescription medication',
            description: 'For example blood thinners, thyroid or blood pressure medicines',
          },
          {
            value: 'condition',
            label: 'Living with a diagnosed medical condition',
            description: 'For example kidney, liver, heart or digestive conditions',
          },
          { value: 'none', label: 'None of these', exclusive: true },
        ],
      },
    ],
  },
];

/** Look up an option's label, for summaries. */
export function optionLabel(questionId, value) {
  for (const step of STEPS) {
    for (const q of step.questions) {
      if (q.id === questionId) {
        return q.options.find((o) => o.value === value)?.label ?? value;
      }
    }
  }
  return value;
}
