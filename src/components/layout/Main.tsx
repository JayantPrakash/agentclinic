import type { ReactNode } from "react";
import styles from "./MainLayout.module.css";

export default function Main({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <main id="main-content" tabIndex={-1} className={styles.main}>{children}</main>;
}
