type StrengthMeterProps = {
  strength: number;
};

export default function StrengthMeter({ strength }: StrengthMeterProps) {
  const labels = ["", "Weak", "Medium", "Strong"];

  const fillClasses = [
    "bg-gray-200",
    "bg-red-500",
    "bg-yellow-500",
    "bg-green-500",
  ];

  return (
    <div className="mt-2 space-y-1">
      <div className="flex gap-2">
        {[1, 2, 3].map((level) => (
          <div
            key={level}
            className={`h-2 flex-1 rounded-full ${
              strength >= level ? fillClasses[strength] : "bg-gray-200"
            }`}
          />
        ))}
      </div>

      {strength > 0 && (
        <p
          className={
            strength === 1
              ? "text-sm text-red-600"
              : strength === 2
                ? "text-sm text-yellow-600"
                : "text-sm text-green-600"
          }
        >
          Password strength: {labels[strength]}
        </p>
      )}
    </div>
  );
}
