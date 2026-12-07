"use client";

import { useState } from "react";
import { initialCourses, MAX_CREDITS, MAX_SEATS, student, type Course } from "../data";
import styles from "../registration.module.css";

type Message = { text: string; type: "success" | "error" } | null;

function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  const full = course.enrolled >= MAX_SEATS;
  return (
    <tr>
      <td><strong>{course.code}</strong></td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
      <td>{course.enrolled}/{MAX_SEATS}</td>
      <td><span className={full ? styles.full : styles.available}>{full ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}</span></td>
      <td><button className={styles.smallButton} onClick={() => onTake(course.code)}>Take</button></td>
    </tr>
  );
}

function RegisteredList({ registered, onDrop }: { registered: Course[]; onDrop: (code: string) => void }) {
  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);
  return (
    <section className={styles.panel}>
      <div className={styles.sectionHeading}>
        <h2>Registered Courses</h2>
        <strong className={styles.creditTotal}>Total credits: {totalCredits} / {MAX_CREDITS}</strong>
      </div>
      {registered.length === 0 ? <p className={styles.empty}>No courses registered yet.</p> : (
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Code</th><th>Course name</th><th>Credits</th><th>Action</th></tr></thead>
            <tbody>{registered.map((course) => (
              <tr key={course.code}><td>{course.code}</td><td>{course.name}</td><td>{course.credits}</td>
                <td><button className={styles.dropButton} onClick={() => onDrop(course.code)}>Drop</button></td></tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: No duplicate
    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${course.name}.`, type: "error" });
      return;
    }

    // Rule 2: Prerequisite
    const missingPrerequisite = course.prereq.find((p) => !student.completed.includes(p));
    if (missingPrerequisite) {
      setMessage({
        text: `Cannot take ${course.name}. Prerequisite not completed: ${missingPrerequisite}.`,
        type: "error",
      });
      return;
    }

    // Rule 3: Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${course.code} is FULL (40/40).`, type: "error" });
      return;
    }

    // Rule 4: Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${course.name}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
        type: "error",
      });
      return;
    }

    setRegistered((previous) => [...previous, course]);
    setCourses((previous) => previous.map((c) =>
      c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c
    ));
    setMessage({ text: `${course.name} registered successfully.`, type: "success" });
  }

  function handleDrop(code: string) {
    const course = registered.find((c) => c.code === code);
    if (!course) return;

    setRegistered((previous) => previous.filter((c) => c.code !== code));
    setCourses((previous) => previous.map((c) =>
      c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c
    ));
    setMessage({ text: `${course.name} dropped successfully.`, type: "success" });
  }

  return (
    <div className={styles.stack}>
      <section className={styles.panel}>
        <p className={styles.eyebrow}>STUDENT REGISTRATION</p>
        <h1>Register for Courses</h1>
        <p className={styles.muted}>{student.name} · {student.id}</p>
        <div className={styles.creditBar}>
          <span>Current credits</span><strong>{totalCredits} / {MAX_CREDITS}</strong>
        </div>
        {message && <div role="status" className={message.type === "success" ? styles.successMessage : styles.errorMessage}>{message.text}</div>}
      </section>

      <section className={styles.panel}>
        <h2>Available Courses</h2>
        <p className={styles.note}>Take a course only if all four registration rules are satisfied.</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead><tr><th>Code</th><th>Course name</th><th>Cr.</th><th>Prerequisite</th><th>Seats</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>{courses.map((course) => <CourseRow key={course.code} course={course} onTake={handleTake} />)}</tbody>
          </table>
        </div>
      </section>

      <RegisteredList registered={registered} onDrop={handleDrop} />
    </div>
  );
}
