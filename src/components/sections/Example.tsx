import styles from './Example.module.css';

// MGS 11 December 2026 (08-funnel.md): one labelled, synthetic example. It has no input fields and collects nothing.
export default function Example() {
  return (
    <section className={styles.section} id="example" aria-labelledby="example-title">
      <div className={styles.container}>
        <p className={styles.label}>Example</p>
        <p className={styles.disclaimer}>A fictional illustration, not a real client. It has no fields and collects nothing.</p>
        <h2 className={styles.title} id="example-title">How to hand work over for review without searching a chat</h2>
        <p className={styles.situation}>
          In a small product team, a specialist hands work over for review in a chat. The person who should review it cannot see
          the current version or does not know that a decision is expected from them. The prototype has a review queue. The team
          is deciding whether to add an automatic reminder.
        </p>

        <div className={styles.states}>
          <article>
            <h3>The specialist sees</h3>
            <p>Task: review the new screen. Version: mockup B. Decision needed: keep one step or split it.</p>
          </article>
          <article>
            <h3>The reviewer sees</h3>
            <p>Needs decision → New screen → mockup B → keep one step or split it.</p>
          </article>
        </div>

        <h3 className={styles.sub}>The decision</h3>
        <p className={styles.situation}>
          The first test keeps only the task name, a link to the current version and the status “Needs decision”. The automatic
          reminder, the chat integration and analytics wait. If handover is clear but the queue still gets lost afterwards, the
          team returns to reminders.
        </p>

        <dl className={styles.questions}>
          <div>
            <dt>For a founder</dt>
            <dd>Which action should happen after the prototype? What would show that it can be done without extra explanation?</dd>
          </div>
          <div>
            <dt>For a specialist</dt>
            <dd>Which state should be shown, and which work should not be started yet?</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
