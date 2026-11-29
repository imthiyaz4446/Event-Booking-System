"use client";

import { useEffect, useState } from "react";

type EventItem = {
  id: string;
  title: string;
  description?: string | null;
  capacity: number;
  remaining: number;
};

export default function AdminPage() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadEvents() {
    try {
      const response = await fetch("/api/events", { cache: "no-store" });
      const data = await response.json();
      setEvents(data.events || []);
    } catch {
      setMessage("Could not load events");
    }
  }

  useEffect(() => {
    loadEvents();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formEl = e.currentTarget;
    const form = new FormData(formEl);

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.get("title"),
          description: form.get("description"),
          capacity: Number(form.get("capacity")),
        }),
      });

      const data = await response.json();

      if (data.success) {
        setMessage("Event created successfully");
        formEl.reset();
        loadEvents();
      } else {
        setMessage(data.detail || data.error || "Failed to create event");
      }
    } catch {
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-black mb-6">
          Admin Dashboard
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Event Title"
            className="w-full border border-gray-300 p-3 rounded text-black"
            required
          />

          <textarea
            name="description"
            placeholder="Event Description"
            className="w-full border border-gray-300 p-3 rounded text-black"
            rows={4}
            required
          />

          <input
            type="number"
            name="capacity"
            min={1}
            placeholder="Capacity"
            className="w-full border border-gray-300 p-3 rounded text-black"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-purple-600 text-white px-6 py-3 rounded disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>

        {message && <p className="mt-4 text-black">{message}</p>}
      </div>

      <div className="bg-white shadow-lg rounded-lg p-6 mt-6">
        <h2 className="text-xl font-semibold text-black mb-4">
          Existing Events
        </h2>

        {events.length === 0 ? (
          <p className="text-gray-600">No events yet.</p>
        ) : (
          <ul className="space-y-3">
            {events.map((ev) => (
              <li
                key={ev.id}
                className="border border-gray-200 rounded p-3 flex justify-between items-start"
              >
                <div>
                  <p className="font-medium text-black">{ev.title}</p>
                  {ev.description && (
                    <p className="text-sm text-gray-600">{ev.description}</p>
                  )}
                </div>
                <span className="text-sm text-black whitespace-nowrap ml-4">
                  {ev.remaining} / {ev.capacity} left
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}