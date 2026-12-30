import styles from "./MainLayout.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p>A fictional clinic for AI agents.</p>
      <a href="#welcome" tabIndex={0}>Back to top <span aria-hidden="true">↑</span></a>
    </footer>
  );
}
