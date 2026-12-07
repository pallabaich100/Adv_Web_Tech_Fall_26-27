import Link from "next/link";
import { MAX_CREDITS, MAX_SEATS, student } from "./data";
import styles from "./registration.module.css";

const rules = [
  "No duplicate: a course cannot be registered more than once.",
  "Prerequisite: all required courses must already be passed.",
  `Seat limit: a course must have fewer than ${MAX_SEATS} enrolled students.`,
  `Credit limit: registered credits plus the new course must be ${MAX_CREDITS} or less.`,
];

export default function RegistrationHome() {
  return (
    <div className={styles.stack}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>ADVANCED PROGRAMMING IN WEB TECHNOLOGIES</p>
        <h1>Welcome to AIUB Course Registration</h1>
        <p>Check offered courses and register for the courses you are eligible to take.</p>
        <Link className={styles.primaryButton} href="/registration/register">Start Registration</Link>
      </section>

      <section className={styles.panel}>
        <h2>Student Information</h2>
        <div className={styles.infoGrid}>
          <div><span className={styles.muted}>Student name</span><strong>{student.name}</strong></div>
          <div><span className={styles.muted}>Student ID</span><strong>{student.id}</strong></div>
        </div>
        <h3>Completed courses (Passed)</h3>
        <div className={styles.chips}>
          {student.completed.map((course) => <span className={styles.chip} key={course}>{course}</span>)}
        </div>
      </section>

      <section className={styles.panel}>
        <h2>Registration Rules</h2>
        <ol className={styles.rules}>
          {rules.map((rule) => <li key={rule}>{rule}</li>)}
        </ol>
        <p className={styles.note}>A registered course does not automatically become a passed course.</p>
      </section>
    </div>
  );
}
