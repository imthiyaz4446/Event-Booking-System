"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    const response = await fetch("/api/events");
    const data = await response.json();

    setEvents(data.events || []);
    setLoading(false);
  }

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        Event Booking System
      </h1>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No events found.</p>
      ) : (
        <div className="grid gap-4">
          {events.map((event) => (
            <div
              key={event.id}
              className="border rounded-lg p-4 shadow"
            >
              <h2 className="text-2xl font-semibold">
                {event.title}
              </h2>

              <p>{event.description}</p>

              <p className="mt-2">
                Capacity: {event.capacity}
              </p>

              <p>
                Remaining Seats: {event.remaining}
              </p>

              <button
                disabled={event.remaining === 0}
                className={`mt-4 px-4 py-2 rounded text-white ${
                  event.remaining === 0
                    ? "bg-gray-400"
                    : "bg-blue-600"
                }`}
              >
                {event.remaining === 0
                  ? "Sold Out"
                  : "Book Ticket"}
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}