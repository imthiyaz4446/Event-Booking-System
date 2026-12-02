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

  async function createHold(eventId: string) {
    const userId = prompt("Enter User ID");
    const quantity = prompt("Seats Required");

    if (!userId || !quantity) return;

    const response = await fetch("/api/holds", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId,
        eventId,
        quantity: Number(quantity),
      }),
    });

    const result = await response.json();

    if (result.success) {
      setMessage(
        `Hold Created Successfully. Hold ID: ${result.hold.id}`
      );
    } else {
      setMessage(result.error);
    }

    loadEvents();
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-5xl font-bold mb-8">
          Event Booking Platform
        </h1>

        {message && (
          <div className="bg-green-600 p-4 rounded mb-6">
            {message}
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">

          {events.map((event) => {

            const sold =
              event.capacity - event.remaining;

            return (
              <div
                key={event.id}
                className="bg-zinc-900 rounded-xl overflow-hidden shadow-xl"
              >

                <div className="h-60 bg-zinc-800 flex items-center justify-center">
                  {event.imageUrl ? (
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-5xl">
                      🎟️
                    </div>
                  )}
                </div>

                <div className="p-5">

                  <h2 className="text-2xl font-bold">
                    {event.title}
                  </h2>

                  <p className="text-gray-400 mt-2">
                    {event.description}
                  </p>

                  <div className="mt-4 space-y-1">

                <p>
  📍 {event.venue}
</p>

<p>
  🏙️ {event.city}
</p>

<p>
  💰 ₹{event.price}
</p>

<p>
  📅 {new Date(
    event.startDate
  ).toLocaleString()}
</p>

<div className="grid grid-cols-3 gap-3 mt-4">

  <div className="bg-zinc-800 p-3 rounded-lg text-center">
    <p className="text-gray-400 text-sm">
      Capacity
    </p>
    <p className="font-bold text-xl">
      {event.capacity}
    </p>
  </div>

  <div className="bg-zinc-800 p-3 rounded-lg text-center">
    <p className="text-gray-400 text-sm">
      Booked
    </p>
    <p className="font-bold text-xl text-red-400">
      {event.capacity - event.remaining}
    </p>
  </div>

  <div className="bg-zinc-800 p-3 rounded-lg text-center">
    <p className="text-gray-400 text-sm">
      Available
    </p>
    <p className="font-bold text-xl text-green-400">
      {event.remaining}
    </p>
  </div>

</div>

                  </div>

                  <button
                    onClick={() =>
                      createHold(event.id)
                    }
                    disabled={
                      event.remaining === 0
                    }
                    className={`w-full mt-5 py-3 rounded-lg font-bold ${
                      event.remaining === 0
                        ? "bg-gray-600"
                        : "bg-red-600 hover:bg-red-700"
                    }`}
                  >

                    {event.remaining === 0
                      ? "SOLD OUT"
                      : "BOOK TICKET"}

                  </button>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </main>
  );
}