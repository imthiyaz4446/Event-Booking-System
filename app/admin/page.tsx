"use client";

import { useState } from "react";

export default function AdminPage() {
  const [message, setMessage] = useState("");

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const response = await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        capacity: Number(form.get("capacity")),
      }),
    });

    const data = await response.json();

    if (data.success) {
      setMessage("Event created successfully");
      e.currentTarget.reset();
    } else {
      setMessage(data.error);
    }
  }

  return (
    <main className="max-w-2xl mx-auto p-8">
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h1 className="text-3xl font-bold text-black mb-6">
          Admin Dashboard
        </h1>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >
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
            placeholder="Capacity"
            className="w-full border border-gray-300 p-3 rounded text-black"
            required
          />

          <button
            type="submit"
            className="bg-purple-600 text-white px-6 py-3 rounded"
          >
            Create Event
          </button>
        </form>

        {message && (
          <p className="mt-4 text-black">
            {message}
          </p>
        )}
      </div>
    </main>
  );
}