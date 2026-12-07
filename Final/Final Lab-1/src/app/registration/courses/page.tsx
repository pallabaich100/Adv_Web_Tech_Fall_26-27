import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";
import styles from "../registration.module.css";

export default function OfferedCoursesPage() {
  return (
    <section className={styles.panel}>
      <div className={styles.sectionHeading}>
        <div><p className={styles.eyebrow}>THIS SEMESTER</p><h1>Offered Courses</h1></div>
        <span className={styles.count}>{initialCourses.length} courses</span>
      </div>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th>Code</th><th>Course name</th><th>Credits</th><th>Prerequisite</th><th>Seats</th><th>Status</th></tr></thead>
          <tbody>
            {initialCourses.map((course) => {
              const full = course.enrolled >= MAX_SEATS;
              return (
                <tr key={course.code}>
                  <td><Link className={styles.courseLink} href={`/registration/courses/${course.code.replace(" ", "-")}`}>{course.code}</Link></td>
                  <td>{course.name}</td><td>{course.credits}</td>
                  <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
                  <td>{course.enrolled}/{MAX_SEATS}</td>
                  <td><span className={full ? styles.full : styles.available}>{full ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
