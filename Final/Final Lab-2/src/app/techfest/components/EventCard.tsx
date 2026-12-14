import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: Event }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow transition-shadow duration-300 hover:shadow-xl">
      <div className="mb-4">
        <CategoryBadge category={event.category} />
      </div>

      <h3 className="mb-2 text-xl font-bold text-gray-900">
        {event.title}
      </h3>

      <div className="mb-5 space-y-2 text-sm text-gray-600">
        <p>Date: {event.date}</p>
        <p>Venue: {event.venue}</p>
      </div>

      <div className="mb-5">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        disabled={isFull}
        className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
      >
        {isFull ? "Sold out" : "Book Now"}
      </button>
    </div>
  );
}
