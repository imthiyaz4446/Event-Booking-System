"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [events, setEvents] = useState<any[]>([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    const response = await fetch("/api/events");
    const data = await response.json();

    setEvents(data.events || []);
  }

  async function bookTicket(eventId: string) {
    const userId = prompt("Enter User ID");

    if (!userId) return;

    const response = await fetch("/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        eventId,
        quantity: 1,
      }),
    });

    const data = await response.json();

    if (data.success) {
      setMessage("✅ Booking created!");
    } else {
      setMessage(`❌ ${data.error}`);
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        Event Booking System
      </h1>

      {message && (
        <div className="mb-4 p-3 bg-green-100 rounded">
          {message}
        </div>
      )}

      <div className="grid gap-4">
        {events.map((event) => (
          <div
            key={event.id}
            className="border rounded-lg p-4 shadow bg-white"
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
              onClick={() => bookTicket(event.id)}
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
    </main>
  );
}
