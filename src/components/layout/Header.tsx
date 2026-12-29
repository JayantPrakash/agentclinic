import styles from "./MainLayout.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <span className={styles.brand}>AgentClinic</span>
    </header>
  );
}
