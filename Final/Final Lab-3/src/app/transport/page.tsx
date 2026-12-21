"use client";

import { useMemo, useState } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import {
  initialValues,
  validate,
  getPasswordStrength,
  type TransportFormValues,
} from "./validate";

type FieldName = keyof TransportFormValues;

export default function TransportPage() {
  const [values, setValues] = useState<TransportFormValues>(initialValues);
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    fullName: false,
    studentId: false,
    email: false,
    mobile: false,
    route: false,
    pickupSlot: false,
    months: false,
    password: false,
    confirmPassword: false,
    terms: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validate(values), [values]);
  const errorCount = Object.keys(errors).length;
  const passwordStrength = getPasswordStrength(values.password);

  function handleChange(field: FieldName, value: string | boolean) {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function handleBlur(field: FieldName) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const allTouched = Object.fromEntries(
      Object.keys(initialValues).map((key) => [key, true])
    ) as Record<FieldName, boolean>;

    setTouched(allTouched);

    if (errorCount === 0) {
      setSubmitted(true);
    }
  }

  function handleApplyAgain() {
    setValues(initialValues);
    setTouched({
      fullName: false,
      studentId: false,
      email: false,
      mobile: false,
      route: false,
      pickupSlot: false,
      months: false,
      password: false,
      confirmPassword: false,
      terms: false,
    });
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <main className="min-h-screen bg-gray-50 px-4 py-12">
        <PassCard
          fullName={values.fullName}
          studentId={values.studentId}
          route={values.route}
          pickupSlot={values.pickupSlot}
          months={values.months}
          onApplyAgain={handleApplyAgain}
        />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-lg sm:p-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            AIUB Transport Pass
          </h1>
          <p className="mt-2 text-gray-500">
            Complete the form to apply for your transport pass.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField
              label="Full Name"
              name="fullName"
              value={values.fullName}
              error={errors.fullName}
              touched={touched.fullName}
              placeholder="Enter your full name"
              onChange={(value) => handleChange("fullName", value)}
              onBlur={() => handleBlur("fullName")}
            />

            <FormField
              label="Student ID"
              name="studentId"
              value={values.studentId}
              error={errors.studentId}
              touched={touched.studentId}
              placeholder="23-51234-1"
              onChange={(value) => handleChange("studentId", value)}
              onBlur={() => handleBlur("studentId")}
            />

            <FormField
              label="AIUB Email"
              name="email"
              type="email"
              value={values.email}
              error={errors.email}
              touched={touched.email}
              placeholder="name@student.aiub.edu"
              onChange={(value) => handleChange("email", value)}
              onBlur={() => handleBlur("email")}
            />

            <FormField
              label="Mobile Number"
              name="mobile"
              type="tel"
              value={values.mobile}
              error={errors.mobile}
              touched={touched.mobile}
              placeholder="01XXXXXXXXX"
              onChange={(value) => handleChange("mobile", value)}
              onBlur={() => handleBlur("mobile")}
            />

            <div className="space-y-1">
              <label htmlFor="route" className="block text-sm font-medium text-gray-700">
                Route
              </label>
              <select
                id="route"
                value={values.route}
                onChange={(event) => handleChange("route", event.target.value)}
                onBlur={() => handleBlur("route")}
                className={
                  touched.route && errors.route
                    ? "w-full rounded-lg border border-red-500 px-3 py-2 outline-none"
                    : "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none"
                }
              >
                <option value="">Select your route</option>
                <option value="Uttara">Uttara</option>
                <option value="Mirpur">Mirpur</option>
                <option value="Dhanmondi">Dhanmondi</option>
                <option value="Banasree">Banasree</option>
                <option value="Mohammadpur">Mohammadpur</option>
              </select>
              {touched.route && errors.route && (
                <p className="text-sm text-red-600">{errors.route}</p>
              )}
            </div>

            <FormField
              label="Months (1-6)"
              name="months"
              type="number"
              value={values.months}
              error={errors.months}
              touched={touched.months}
              placeholder="Enter months"
              onChange={(value) => handleChange("months", value)}
              onBlur={() => handleBlur("months")}
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              Pickup Slot
            </label>

            <div className="flex flex-wrap gap-5">
              {["7:00 AM", "8:30 AM", "10:00 AM"].map((slot) => (
                <label key={slot} className="flex items-center gap-2 text-sm">
                  <input
                    type="radio"
                    name="pickupSlot"
                    value={slot}
                    checked={values.pickupSlot === slot}
                    onChange={(event) => handleChange("pickupSlot", event.target.value)}
                    onBlur={() => handleBlur("pickupSlot")}
                    className="h-4 w-4"
                  />
                  {slot}
                </label>
              ))}
            </div>

            {touched.pickupSlot && errors.pickupSlot && (
              <p className="text-sm text-red-600">{errors.pickupSlot}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <FormField
                label="Password"
                name="password"
                type="password"
                value={values.password}
                error={errors.password}
                touched={touched.password}
                placeholder="Enter password"
                onChange={(value) => handleChange("password", value)}
                onBlur={() => handleBlur("password")}
              />
              <StrengthMeter strength={passwordStrength} />
            </div>

            <FormField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              error={errors.confirmPassword}
              touched={touched.confirmPassword}
              placeholder="Confirm password"
              onChange={(value) => handleChange("confirmPassword", value)}
              onBlur={() => handleBlur("confirmPassword")}
            />
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={values.terms}
                onChange={(event) => handleChange("terms", event.target.checked)}
                onBlur={() => handleBlur("terms")}
                className="mt-1 h-4 w-4"
              />
              <span>I accept the AIUB transport rules and regulations.</span>
            </label>

            {touched.terms && errors.terms && (
              <p className="mt-1 text-sm text-red-600">{errors.terms}</p>
            )}
          </div>

          {Object.values(touched).some(Boolean) && errorCount > 0 && (
            <p className="text-sm font-medium text-red-600">
              {errorCount} fields need attention
            </p>
          )}

          <button
            type="submit"
            disabled={errorCount > 0}
            className={
              errorCount > 0
                ? "w-full cursor-not-allowed rounded-lg bg-gray-400 px-5 py-3 font-semibold text-white"
                : "w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            }
          >
            Apply for Transport Pass
          </button>
        </form>
      </div>
    </main>
  );
}
