"use client";

import { useState, type FormEvent } from "react";
import { events } from "../data";

type FormData = {
  name: string;
  email: string;
  studentId: string;
  event: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  studentId?: string;
  event?: string;
};

export default function RegisterPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    studentId: "",
    event: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.studentId.trim()) {
      newErrors.studentId = "Student ID is required.";
    }

    if (!formData.event) {
      newErrors.event = "Please select an event.";
    }

    setErrors(newErrors);
    setSuccess("");

    if (Object.keys(newErrors).length === 0) {
      setSuccess(formData.event);
    }
  }

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500";

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          Event Registration
        </h1>

        <p className="mb-8 text-center text-gray-600">
          Register for your favourite AIUB Tech Fest event.
        </p>

        {success && (
          <div className="mb-6 rounded-lg bg-green-50 p-4 text-green-800">
            <h2 className="font-bold">Registration Successful!</h2>
            <p className="mt-1">You registered for: {success}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Full Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={errors.name ? "w-full rounded-lg border border-red-500 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" : inputClass}
              placeholder="Enter your full name"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={errors.email ? "w-full rounded-lg border border-red-500 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" : inputClass}
              placeholder="Enter your email"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Student ID
            </label>
            <input
              type="text"
              value={formData.studentId}
              onChange={(e) =>
                setFormData({ ...formData, studentId: e.target.value })
              }
              className={errors.studentId ? "w-full rounded-lg border border-red-500 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" : inputClass}
              placeholder="Enter your student ID"
            />
            {errors.studentId && (
              <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
            )}
          </div>

          <div className="mb-6">
            <label className="mb-2 block font-medium text-gray-700">
              Select Event
            </label>
            <select
              value={formData.event}
              onChange={(e) =>
                setFormData({ ...formData, event: e.target.value })
              }
              className={errors.event ? "w-full rounded-lg border border-red-500 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500" : inputClass}
            >
              <option value="">Choose an event</option>
              {events.map((event) => (
                <option key={event.id} value={event.title}>
                  {event.title}
                </option>
              ))}
            </select>
            {errors.event && (
              <p className="mt-1 text-sm text-red-600">{errors.event}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Register Now
          </button>
        </form>
      </div>
    </main>
  );
}
