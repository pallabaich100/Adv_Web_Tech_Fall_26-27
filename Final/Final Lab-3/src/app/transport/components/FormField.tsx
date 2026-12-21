type FormFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  error?: string;
  touched?: boolean;
  placeholder?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

export default function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  touched,
  placeholder,
  onChange,
  onBlur,
}: FormFieldProps) {
  const hasError = touched && !!error;
  const isValid = touched && !error && value.length > 0;

  return (
    <div className="space-y-1">
      <label htmlFor={name} className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className={
          hasError
            ? "w-full rounded-lg border border-red-500 px-3 py-2 outline-none focus:ring-2 focus:ring-red-200"
            : isValid
              ? "w-full rounded-lg border border-green-500 px-3 py-2 outline-none focus:ring-2 focus:ring-green-200"
              : "w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
        }
      />

      {hasError && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
