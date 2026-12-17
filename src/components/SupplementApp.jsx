'use client';

import { useEffect, useReducer } from 'react';
import { STEPS } from '../data/questions.js';
import Welcome from './Welcome.jsx';
import Questionnaire from './Questionnaire.jsx';
import Results from './Results.jsx';

/*
 * All answers live in this reducer's state, in memory only. Nothing is
 * written to storage or sent over the network; closing or refreshing the
 * tab clears everything.
 */
const initialState = {
  screen: 'welcome', // 'welcome' | 'quiz' | 'results'
  stepIndex: 0,
  furthestStep: 0,
  answers: {},
  interacted: false, // used to avoid stealing focus on first page load
};

function reducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...initialState, screen: 'quiz', interacted: true };
    case 'answer':
      return { ...state, answers: { ...state.answers, [action.id]: action.value } };
    case 'goToStep':
      return { ...state, screen: 'quiz', stepIndex: action.index };
    case 'next': {
      if (state.stepIndex >= STEPS.length - 1) {
        return { ...state, screen: 'results', furthestStep: STEPS.length - 1 };
      }
      const stepIndex = state.stepIndex + 1;
      return { ...state, stepIndex, furthestStep: Math.max(state.furthestStep, stepIndex) };
    }
    case 'back':
      if (state.stepIndex === 0) return { ...state, screen: 'welcome' };
      return { ...state, stepIndex: state.stepIndex - 1 };
    case 'edit':
      return { ...state, screen: 'quiz', stepIndex: 0 };
    case 'restart':
      return { ...initialState, interacted: true };
    default:
      return state;
  }
}

/** The interactive part of the page: welcome, questionnaire and results. */
export default function SupplementApp() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const focusHeading = state.interacted;

  // Links to "/#start" (for example from the How it works page) open step 1 directly.
  useEffect(() => {
    if (window.location.hash === '#start') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
      dispatch({ type: 'start' });
    }
  }, []);

  return (
    <>
        {state.screen === 'welcome' && (
          <Welcome
            onStart={() => dispatch({ type: 'start' })}
            focusHeading={focusHeading}
            hasAnswers={Object.keys(state.answers).length > 0}
            onResume={() => dispatch({ type: 'goToStep', index: 0 })}
          />
        )}
        {state.screen === 'quiz' && (
          <Questionnaire
            stepIndex={state.stepIndex}
            furthestStep={state.furthestStep}
            answers={state.answers}
            onAnswer={(id, value) => dispatch({ type: 'answer', id, value })}
            onNext={() => dispatch({ type: 'next' })}
            onBack={() => dispatch({ type: 'back' })}
            onGoToStep={(index) => dispatch({ type: 'goToStep', index })}
            focusHeading={focusHeading}
          />
        )}
        {state.screen === 'results' && (
          <Results
            answers={state.answers}
            onEdit={() => dispatch({ type: 'edit' })}
            onRestart={() => dispatch({ type: 'restart' })}
            focusHeading={focusHeading}
          />
        )}
    </>
  );
}
