import AnswerSummary from './AnswerSummary.jsx';
import Notice from './Notice.jsx';
import ScreenHeading from './ScreenHeading.jsx';

/** Shown instead of a routine when an automated suggestion would not be appropriate. */
export default function ProfessionalReview({ reasons, answers, focusHeading }) {
  return (
    <>
      <ScreenHeading id="results-heading" eyebrow="Intermission" focusOnMount={focusHeading}>
        Let&rsquo;s get a professional involved
      </ScreenHeading>

      <Notice tone="warning" title="We have not created an automated routine for you" as="div">
        <p>Based on your answers, supplement choices should be made with a qualified professional:</p>
        <ul className="reason-list">
          {reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <p>
          In these situations, needs and safe amounts can be quite different, and some supplements can
          interact with medicines or conditions. A doctor, pharmacist, midwife or registered dietitian can
          give advice that fits you.
        </p>
      </Notice>

      <section className="card" aria-labelledby="bring-heading">
        <h2 id="bring-heading">Take this to your appointment</h2>
        <p>A quick note of your answers can make the conversation easier. Also bring:</p>
        <ul className="check-list">
          <li>The names of any medicines you take, and how often</li>
          <li>The labels or packaging of any supplements you use now</li>
          <li>Any questions about what you would like a supplement to help with</li>
        </ul>
        <AnswerSummary answers={answers} only={['goals', 'diet', 'current']} />
      </section>
    </>
  );
}
