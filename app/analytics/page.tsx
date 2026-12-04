"use client";

import { useEffect, useState } from "react";


export default function AnalyticsPage() {
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
  const user = JSON.parse(
    sessionStorage.getItem("user") || "{}"
  );

  if (user.role !== "ADMIN") {
    window.location.href = "/";
    return;
  }

  loadEvents();
}, []);

  async function loadEvents() {
    const response = await fetch("/api/events");
    const data = await response.json();

    setEvents(data.events || []);
  }

  const totalEvents = events.length;

  const totalCapacity = events.reduce(
    (sum, event) => sum + event.capacity,
    0
  );

  const totalAvailable = events.reduce(
    (sum, event) => sum + event.remaining,
    0
  );

  const totalSold =
    totalCapacity - totalAvailable;

const totalRevenue = events.reduce(
  (sum, event) =>
    sum +
    (event.capacity -
      event.remaining) *
      (event.price || 0),
  0
);

const todayRevenue = events.reduce(
  (sum, event) => {
    const eventDate = new Date(
      event.startDate
    );

    const today = new Date();

    const isToday =
      eventDate.toDateString() ===
      today.toDateString();

    if (!isToday) return sum;

    return (
      sum +
      (event.capacity -
        event.remaining) *
        (event.price || 0)
    );
  },
  0
);

 return (
  <main className="max-w-7xl mx-auto">

    <div className="flex gap-3 mb-6">

      <button
        type="button"
        onClick={() => window.history.back()}
        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg"
      >
        ← Back
      </button>

      <button
        type="button"
        onClick={() => window.history.forward()}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
      >
        Forward →
      </button>

    </div>

      <h1 className="text-5xl font-bold luxury-title mb-8">
        Analytics Dashboard
      </h1>

      <div className="grid md:grid-cols-5 gap-6">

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
            Seats Sold
          </p>

          <h2 className="text-4xl font-bold">
            {totalSold}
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
    Today's Revenue
  </p>

  <h2 className="text-4xl font-bold text-green-400">
    ₹{todayRevenue}
  </h2>
</div>
        <div className="glass-card p-6">
          <p className="text-gray-400">
            Total Revenue
          </p>

          <h2 className="text-4xl font-bold">
            ₹{totalRevenue}
          </h2>
        </div>

      </div>

      <div className="glass-card mt-8 p-8">

        <h2 className="text-3xl font-bold mb-6">
          Revenue Per Event
        </h2>

        <div className="space-y-5">

          {events.map((event) => {
const eventEnded =
  new Date(event.startDate) <
  new Date();
            const sold =
              event.capacity -
              event.remaining;

            const revenue =
              sold *
              (event.price || 0);

            return (
              <div
                key={event.id}
                className={`border border-white/10 rounded-xl p-5 ${
  eventEnded
    ? "opacity-40 grayscale"
    : ""
}`}
              >
{eventEnded && (
  <div className="inline-block bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold mb-3">
    Event Ended
  </div>
)}
                <h3 className="text-2xl font-bold mb-3">
                  {event.title}
                </h3>

                <div className="grid md:grid-cols-4 gap-4">

                  <div>
                    <p className="text-gray-400">
                      Capacity
                    </p>

                    <p className="font-bold">
                      {event.capacity}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Seats Sold
                    </p>

                    <p className="font-bold">
                      {sold}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Remaining
                    </p>

                    <p className="font-bold">
                      {event.remaining}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-400">
                      Revenue
                    </p>

                    <p className="font-bold text-green-400">
                      ₹{revenue}
                    </p>
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </main>
  );
}