import { STEPS } from '../data/questions.js';
import Button from './Button.jsx';
import Notice from './Notice.jsx';
import ScreenHeading from './ScreenHeading.jsx';

const FEATURES = [
  { title: `${STEPS.length} quick steps`, text: 'Goals, a little about you, diet, current supplements and a short health check.' },
  { title: 'Clear reasons', text: 'Every suggestion shows the simple rule behind it. No black box, no AI guesswork.' },
  { title: 'Stays with you', text: 'Your answers are held in this tab only. Nothing is sent or saved.' },
];

export default function Welcome({ onStart, onResume, hasAnswers, focusHeading }) {
  return (
    <section className="screen welcome" aria-labelledby="welcome-title">
      <ScreenHeading id="welcome-title" eyebrow="Side A · Track 01" focusOnMount={focusHeading}>
        Build a supplement routine that makes sense for you
      </ScreenHeading>
      <p className="lede">
        Answer a few questions and get a straightforward starting point: what might be worth considering,
        when to take it, and why it was suggested.
      </p>

      <ul className="feature-list">
        {FEATURES.map((f) => (
          <li key={f.title} className="feature">
            <h2 className="feature__title">{f.title}</h2>
            <p>{f.text}</p>
          </li>
        ))}
      </ul>

      <Notice title="Before you begin">
        <p>
          This is general educational information, not medical advice. It cannot replace a conversation with
          a doctor, pharmacist or registered dietitian.
        </p>
      </Notice>

      <div className="actions">
        {hasAnswers ? (
          <>
            <Button onClick={onResume}>Continue your answers</Button>
            <Button variant="secondary" onClick={onStart}>
              Start fresh
            </Button>
          </>
        ) : (
          <Button onClick={onStart}>Start the questionnaire</Button>
        )}
      </div>
    </section>
  );
}
