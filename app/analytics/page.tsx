"use client";

import { useEffect, useState } from "react";

export default function AnalyticsPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    const response = await fetch("/api/events");
    const data = await response.json();

    setEvents(data.events || []);
  }

  const totalEvents = events.length;

  const totalCapacity = events.reduce(
    (sum, e) => sum + e.capacity,
    0
  );

  const totalAvailable = events.reduce(
    (sum, e) => sum + e.remaining,
    0
  );

  const totalBooked =
    totalCapacity - totalAvailable;

  const estimatedRevenue = events.reduce(
    (sum, e) =>
      sum +
      (e.capacity - e.remaining) *
        (e.price || 0),
    0
  );

  return (
    <main className="max-w-7xl mx-auto">

      <h1 className="text-5xl font-bold luxury-title mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-4 gap-6">

        <div className="glass-card p-6">
          <p className="text-gray-400">
            Total Events
          </p>

          <h2 className="text-4xl font-bold">
            {totalEvents}
          </h2>
        </div>

        <div className="glass-card p-6">
          <p className="text-gray-400">
            Seats Booked
          </p>

          <h2 className="text-4xl font-bold">
            {totalBooked}
          </h2>
        </div>

        <div className="glass-card p-6">
          <p className="text-gray-400">
            Available Seats
          </p>

          <h2 className="text-4xl font-bold">
            {totalAvailable}
          </h2>
        </div>

        <div className="glass-card p-6">
          <p className="text-gray-400">
            Estimated Revenue
          </p>

          <h2 className="text-4xl font-bold">
            ₹{estimatedRevenue}
          </h2>
        </div>

      </div>

      <div className="glass-card p-8 mt-8">

        <h2 className="text-3xl font-bold mb-6">
          Event Summary
        </h2>

        <div className="space-y-4">

          {events.map((event) => (
            <div
              key={event.id}
              className="border border-white/10 p-4 rounded-xl"
            >
              <h3 className="text-xl font-bold">
                {event.title}
              </h3>

              <p>
                Venue: {event.venue}
              </p>

              <p>
                Capacity:
                {" "}
                {event.capacity}
              </p>

              <p>
                Remaining:
                {" "}
                {event.remaining}
              </p>

              <p>
                Price:
                {" "}
                ₹{event.price}
              </p>
            </div>
          ))}

        </div>

      </div>

    </main>
  );
}