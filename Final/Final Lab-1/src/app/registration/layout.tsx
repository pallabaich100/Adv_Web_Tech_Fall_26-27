import Link from "next/link";
import styles from "./registration.module.css";

export default function RegistrationLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <div className={styles.navInner}>
          <Link className={styles.brand} href="/registration">AIUB Registration</Link>
          <nav className={styles.nav}>
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href="/registration/register">Register</Link>
          </nav>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>AIUB Course Registration System</footer>
    </div>
  );
}
