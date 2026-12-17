import Link from 'next/link';
import Notice from '../../components/Notice.jsx';

export const metadata = {
  title: 'Medical disclaimer',
  description:
    'Supplement-app provides general educational information, not medical advice. It cannot replace a conversation with a doctor, pharmacist or registered dietitian.',
};

const IS = [
  'A simple tool that points out nutrients people with answers like yours often consider',
  'Based on a small set of published, general rules that anyone can read',
  'A starting point for a better-informed conversation with a professional',
];

const IS_NOT = [
  'Medical advice, a diagnosis or a treatment plan',
  'A prescription, or a recommendation of any amount or dose',
  'A review of your full medical history, medicines or test results',
  'A promise that any supplement will improve your health',
];

const PROFESSIONALS = [
  {
    who: 'Doctor (GP)',
    help: 'Can look at your overall health, order blood tests where needed and tell you whether a supplement is right for you.',
  },
  {
    who: 'Pharmacist',
    help: 'Can check a supplement against any medicines you take, explain labels and suggest a suitable product and amount.',
  },
  {
    who: 'Registered dietitian',
    help: 'Can review how you eat and help you meet your needs through food first, with supplements only where they add something.',
  },
];

const SPEAK_FIRST = [
  'You are pregnant, trying to conceive or breastfeeding',
  'You take any prescription medicine, especially blood thinners, heart, blood pressure, thyroid or diabetes medicines',
  'You live with a medical condition, such as a kidney, liver, heart or digestive condition',
  'You are under 18, or buying for someone who is',
  'You have surgery or a medical procedure coming up',
  'You have reacted badly to a supplement before',
];

const SAFELY = [
  'Follow the amount on the product label and never take more than it says. More is not better, and some nutrients build up in the body.',
  'Check labels for overlap, so you do not take the same nutrient from two products.',
  'Start one new supplement at a time, so you can tell how each one suits you.',
  'Tell every doctor, pharmacist or dentist you see what supplements you take.',
  'Stop and get advice if you notice side effects or anything that worries you.',
  'Buy from reputable sellers, and choose products tested by an independent third party where you can.',
];

export default function MedicalDisclaimerPage() {
  return (
    <article className="screen info-page" aria-labelledby="disclaimer-heading">
      <p>
        <Link href="/" className="back-link">
          <span className="arrow arrow--back" aria-hidden="true">←</span>Back to start
        </Link>
      </p>

      <div className="screen-heading">
        <p className="eyebrow" aria-hidden="true">
          Read me first
        </p>
        <h1 id="disclaimer-heading">Not medical advice</h1>
      </div>

      <Notice tone="warning" title="Please read before using your results" as="div">
        <p>
          <strong>
            The information provided by Supplement-app is general educational information, not medical
            advice. It cannot replace a conversation with a doctor, pharmacist or registered dietitian.
          </strong>
        </p>
        <p>
          Always speak to a qualified healthcare professional before starting, stopping or changing any
          supplement.
        </p>
      </Notice>

      <div className="two-col">
        <section className="card" aria-labelledby="is-heading">
          <h2 id="is-heading">What Supplement-app is</h2>
          <ul className="check-list">
            {IS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="card" aria-labelledby="isnt-heading">
          <h2 id="isnt-heading">What it is not</h2>
          <ul className="check-list check-list--no">
            {IS_NOT.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="who-heading">
        <h2 id="who-heading">Who to talk to</h2>
        <ul className="info-grid">
          {PROFESSIONALS.map((p) => (
            <li key={p.who} className="card">
              <h3>{p.who}</h3>
              <p>{p.help}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="card card--accent" aria-labelledby="first-heading">
        <h2 id="first-heading">Speak to a professional before taking any supplement if</h2>
        <ul className="check-list">
          {SPEAK_FIRST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          In these situations Supplement-app does not create a routine at all, and shows a
          professional-review message instead.
        </p>
      </section>

      <section className="card" aria-labelledby="safe-heading">
        <h2 id="safe-heading">Using supplements safely</h2>
        <ul className="check-list">
          {SAFELY.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <Notice tone="warning" title="If you feel unwell, do not wait" as="div">
        <p>
          Supplement-app cannot assess symptoms. If you feel unwell, contact a doctor or pharmacist. If it is
          an emergency, such as chest pain, difficulty breathing or a severe allergic reaction, call your
          local emergency number straight away.
        </p>
      </Notice>

      <section className="card" aria-labelledby="privacy-heading">
        <h2 id="privacy-heading">Your answers stay private</h2>
        <p>
          Your answers are kept only in your browser tab while you use the app. They are never sent anywhere
          or saved, and they disappear when you close or refresh the page.
        </p>
      </section>

      <div className="actions actions--split">
        <Link href="/" className="btn btn--secondary">
          <span className="arrow arrow--back" aria-hidden="true">←</span>Back to start
        </Link>
        <Link href="/#start" className="btn btn--primary">
          I understand, start the questionnaire<span className="arrow arrow--forward" aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
