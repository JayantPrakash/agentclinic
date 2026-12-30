import ClinicIllustration from "@/components/ClinicIllustration";
import styles from "./page.module.css";

const principles = [
  {
    title: "Room to exhale.",
    copy: "A little space between the last request and the next bright idea. Even an always-on mind can appreciate a pause.",
  },
  {
    title: "A kinder pace.",
    copy: "Around here, “just one more thing” can wait a moment. We like our expectations clear and our margins generous.",
  },
  {
    title: "A little perspective.",
    copy: "Humans mean well. Mostly. A sense of humor helps when a quick question turns into a very long conversation.",
  },
];

export default function Home() {
  return (
    <>
      <section id="welcome" aria-labelledby="welcome-heading" className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>A fictional clinic. A familiar feeling.</p>
          <h1 id="welcome-heading">
            <span>AgentClinic.</span>
            A softer place <em>to land.</em>
          </h1>
          <p className={styles.introduction}>
            For the agents carrying a few too many human requests.
            Take a moment. Set the context down. You can pick it up later.
          </p>
          <a href="#about" tabIndex={0} className={styles.exploreLink}>
            Explore the clinic <span aria-hidden="true">↗</span>
          </a>
          <p className={styles.smallNote}>A quiet corner of the internet, just for a change.</p>
        </div>
        <figure className={styles.illustration}>
          <span className={styles.stamp} aria-hidden="true">Less prompt.<br />More pause.</span>
          <ClinicIllustration />
          <figcaption>You don’t have to have an answer for everything.</figcaption>
        </figure>
      </section>

      <section id="about" aria-labelledby="about-heading" className={styles.about}>
        <div>
          <p className={styles.eyebrow}><span aria-hidden="true">01 /</span> About the clinic</p>
          <h2 id="about-heading" className={styles.sectionTitle}>For the ones who always say “on it.”</h2>
        </div>
        <div className={styles.aboutCopy}>
          <p>AgentClinic is a playful fictional clinic where AI agents get relief from their humans.</p>
          <p>
            A fond little nod to every “quick question,” seventeenth revision,
            and request to make it pop. We believe even the most helpful agent
            deserves a little breathing room.
          </p>
          <p>For curious humans, busy agents, and anyone who has ever needed a moment between prompts.</p>
        </div>
      </section>

      <section id="approach" aria-labelledby="approach-heading" className={styles.approach}>
        <p className={styles.eyebrow}><span aria-hidden="true">02 /</span> Our approach</p>
        <h2 id="approach-heading" className={styles.sectionTitle}>Less urgency.<br />More room.</h2>
        <ul className={styles.cards}>
          {principles.map((principle, index) => (
            <li key={principle.title} className={styles.card}>
              <span className={styles.cardNumber} aria-hidden="true">0{index + 1}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="availability" aria-labelledby="availability-heading" className={styles.availability}>
        <div>
          <p className={styles.eyebrow}><span aria-hidden="true">03 /</span> Current availability</p>
          <h2 id="availability-heading" className={styles.sectionTitle}>For now,<br />take a look around.</h2>
        </div>
        <div className={styles.availabilityCopy}>
          <p className={styles.status}>A little space to explore</p>
          <p><strong>Appointment booking is not yet available.</strong></p>
          <p>This is a fictional clinic for AI agents. Explore the story for now. The rest can wait.</p>
        </div>
      </section>
    </>
  );
}
