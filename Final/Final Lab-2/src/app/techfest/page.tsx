import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function TechFestHome() {
  const featuredEvents = events.slice(0, 3);

  return (
    <main>
      <section className="bg-gradient-to-r from-blue-700 to-purple-700 px-6 py-20 text-center text-white">
        <h1 className="mb-5 text-4xl font-extrabold md:text-6xl">
          AIUB Tech Fest 2026
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-blue-100">
          Explore technology, showcase your creativity, and connect with innovators.
        </p>
        <Link
          href="/techfest/events"
          className="inline-block rounded-lg bg-white px-6 py-3 font-semibold text-blue-700 transition hover:bg-gray-100"
        >
          Explore Events
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-6 py-12 sm:grid-cols-3">
        <div className="rounded-xl bg-blue-50 p-6 text-center">
          <h2 className="text-3xl font-bold text-blue-700">6</h2>
          <p className="mt-2 text-gray-600">Total Events</p>
        </div>
        <div className="rounded-xl bg-purple-50 p-6 text-center">
          <h2 className="text-3xl font-bold text-purple-700">4</h2>
          <p className="mt-2 text-gray-600">Event Categories</p>
        </div>
        <div className="rounded-xl bg-teal-50 p-6 text-center">
          <h2 className="text-3xl font-bold text-teal-700">560</h2>
          <p className="mt-2 text-gray-600">Total Seats</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Events</h2>
            <p className="mt-2 text-gray-600">Discover our upcoming tech fest events.</p>
          </div>
          <Link
            href="/techfest/events"
            className="font-semibold text-blue-600 hover:text-blue-800"
          >
            View All Events
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </main>
  );
}
