import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, MAX_SEATS, student } from "../../data";
import styles from "../../registration.module.css";

type CourseDetailProps = {
  params: Promise<{ code: string }>;
};

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) notFound();

  const missingPrerequisite = course.prereq.find((p) => !student.completed.includes(p));
  const eligible = !missingPrerequisite;
  const full = course.enrolled >= MAX_SEATS;

  return (
    <section className={styles.panel}>
      <Link className={styles.backLink} href="/registration/courses">← Back to offered courses</Link>
      <p className={styles.eyebrow}>COURSE DETAILS</p>
      <h1>{course.name}</h1>
      <p className={styles.courseCode}>{course.code}</p>
      <div className={styles.detailGrid}>
        <div><span className={styles.muted}>Credits</span><strong>{course.credits}</strong></div>
        <div><span className={styles.muted}>Prerequisite</span><strong>{course.prereq.length ? course.prereq.join(", ") : "None"}</strong></div>
        <div><span className={styles.muted}>Enrolled</span><strong>{course.enrolled}/{MAX_SEATS}</strong></div>
        <div><span className={styles.muted}>Seat status</span><strong>{full ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</strong></div>
      </div>
      <div className={eligible ? styles.successMessage : styles.errorMessage}>
        {eligible ? "Eligible: you have completed all prerequisites." : `Not eligible: missing ${missingPrerequisite}`}
      </div>
      <p className={styles.note}>Eligibility here checks passed courses only. Registration is not the same as passing a course.</p>
    </section>
  );
}
