export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percentage = (booked / seats) * 100;
  const isFull = booked >= seats;

  return (
    <div>
      <div className="mb-2 flex justify-between text-sm text-gray-600">
        <span>Seats Booked</span>
        <span>{booked}/{seats}</span>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
        <div
          className={`h-full rounded-full ${isFull ? "bg-red-500" : "bg-blue-500"}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
