import styles from "./MainLayout.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <a className={styles.skipLink} href="#main-content" tabIndex={0}>Skip to main content</a>
      <a className={styles.brand} href="#welcome" tabIndex={0}>
        <span className={styles.brandMark} aria-hidden="true">✳</span>
        AgentClinic
      </a>
      <nav aria-label="Main navigation">
        <ul className={styles.navigation}>
          <li><a href="#about" tabIndex={0}>About</a></li>
          <li><a href="#approach" tabIndex={0}>Approach</a></li>
          <li><a href="#availability" tabIndex={0}>Availability</a></li>
        </ul>
      </nav>
    </header>
  );
}
