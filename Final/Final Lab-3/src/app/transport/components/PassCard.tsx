type PassCardProps = {
  fullName: string;
  studentId: string;
  route: string;
  pickupSlot: string;
  months: string;
  onApplyAgain: () => void;
};

export default function PassCard({
  fullName,
  studentId,
  route,
  pickupSlot,
  months,
  onApplyAgain,
}: PassCardProps) {
  const totalFee = Number(months) * 1500;

  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-green-200 bg-white p-8 shadow-lg">
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-green-700">
          Transport Pass Approved!
        </h2>
        <p className="mt-2 text-gray-500">
          Your application has been submitted successfully.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Full Name</span>
          <strong>{fullName}</strong>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Student ID</span>
          <strong>{studentId}</strong>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Route</span>
          <strong>{route}</strong>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Pickup Slot</span>
          <strong>{pickupSlot}</strong>
        </div>

        <div className="flex justify-between border-b pb-3">
          <span className="text-gray-500">Duration</span>
          <strong>{months} Month(s)</strong>
        </div>

        <div className="flex justify-between pt-2 text-lg">
          <strong>Total Fee Payable</strong>
          <strong className="text-green-700">{totalFee} Tk</strong>
        </div>
      </div>

      <button
        type="button"
        onClick={onApplyAgain}
        className="mt-8 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Apply Again
      </button>
    </div>
  );
}
