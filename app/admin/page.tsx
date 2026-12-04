"use client";

import { useEffect, useRef, useState } from "react";

export default function AdminPage() {
  const [message, setMessage] = useState("");
  const [events, setEvents] = useState<any[]>([]);
  const [ratingStats, setRatingStats] =
  useState<Record<string, any>>({});
  const [previewImage, setPreviewImage] =
    useState("");
  const [editingEvent, setEditingEvent] =
    useState<any>(null);
  const formRef =
    useRef<HTMLFormElement>(null);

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

  async function loadRatingStats(
  eventId: string
) {
  const response =
    await fetch(
      `/api/rating?eventId=${eventId}`
    );

  const data =
    await response.json();

  setRatingStats((prev) => ({
    ...prev,
    [eventId]: data,
  }));
}

async function loadEvents() {
  const response =
    await fetch("/api/events");

  const data =
    await response.json();

  const fetchedEvents =
    data.events || [];

  setEvents(fetchedEvents);

  for (const event of fetchedEvents) {
    loadRatingStats(event.id);
  }
}
  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    const form = new FormData(e.currentTarget);

    const response = await fetch("/api/events", 
      {
      method: editingEvent
        ? "PUT"
        : "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: editingEvent?.id,
        title: form.get("title"),
        description: form.get("description"),
        category: form.get("category"),
        venue: form.get("venue"),
        city: form.get("city"),
        imageUrl: form.get("imageUrl"),
        startDate: form.get("startDate"),
        endDate: form.get("endDate"),
        price: Number(form.get("price")) || 500,
        featured: form.get("featured") === "on",
        capacity: Number(form.get("capacity")),
         remaining: Number(form.get("capacity")),
      }),
    });

    const data = await response.json();

    if (data.success) {
      setMessage(
        editingEvent
          ? "✅ Event Updated"
          : "✅ Event Created"
      );

      formRef.current?.reset();

      setEditingEvent(null);

      setPreviewImage("");

      loadEvents();
    } else {
  setMessage(data.error);
}

}

function editEvent(event: any) {
      setEditingEvent(event);

      setPreviewImage(
        event.imageUrl || ""
      );
    }

    async function deleteEvent(
      eventId: string
    ) {
      const response = await fetch(
        "/api/events",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            eventId,
          }),
        }
      );
      const data =
        await response.json();

      if (data.success) {
        setMessage(
          "✅ Event Deleted"
        );

        loadEvents();
      }
    }

    return (
      <main className="min-h-screen p-8">
        <div className="max-w-7xl mx-auto">

          <h1 className="text-5xl font-bold luxury-title mb-8">
            Admin Dashboard
          </h1>

          <div className="glass-card p-8 mb-10">

            <h2 className="text-3xl font-bold mb-6">
              {editingEvent
                ? "Edit Event"
                : "Create Event"}
            </h2>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <input
                name="title"
                defaultValue={editingEvent?.title}
                placeholder="Event Title"
                className="w-full p-3 rounded"
                required
              />

              <textarea
                name="description"
                defaultValue={editingEvent?.description}
                placeholder="Description"
                rows={4}
                className="w-full p-3 rounded"
                required
              />

              <select
                name="category"
                className="w-full p-3 rounded"
                required
              >
                <option value="">
                  Select Category
                </option>

                <option value="Music">
                  Music
                </option>

                <option value="Sports">
                  Sports
                </option>

                <option value="Movie">
                  Movie
                </option>

                <option value="Comedy">
                  Comedy
                </option>

                <option value="Technology">
                  Technology
                </option>

                <option value="Gaming">
                  Gaming
                </option>

                <option value="Workshop">
                  Workshop
                </option>

                <option value="Conference">
                  Conference
                </option>
              </select>

              <input
                name="venue"
                defaultValue={editingEvent?.venue}
                placeholder="Venue"
                className="w-full p-3 rounded"
                required
              />

              <input
                name="city"
                defaultValue={editingEvent?.city}
                placeholder="City"
                className="w-full p-3 rounded"
                required
              />

              <input
                type="datetime-local"
                name="startDate"
                className="w-full p-3 rounded"
                required
              />

              <input
                type="datetime-local"
                name="endDate"
                className="w-full p-3 rounded"
                required
              />
<input
  type="number"
  name="capacity"
  placeholder="Capacity"
  className="w-full border p-3 rounded text-black"
  required
/>
              <input
                type="number"
                name="price"
                defaultValue={editingEvent?.price}
                placeholder="Ticket Price"
                className="w-full p-3 rounded"
                required
              />

          <input
  name="imageUrl"
  defaultValue={editingEvent?.imageUrl}
  placeholder="Banner Image URL"
  className="w-full p-3 rounded"
  onChange={(e) => {
  console.log(e.target.value);
  setPreviewImage(
    e.target.value.trim()
  );
}}
/>
{previewImage && (
  <img
    src={previewImage}
    alt="Preview"
    className="w-full h-64 object-cover rounded-xl"
    onError={(e) => {
      e.currentTarget.style.display =
        "none";
    }}
  />
)}

              <label className="flex gap-3 items-center">
                <input
                  type="checkbox"
                  name="featured"
                />
                Featured Event
              </label>

              <button
                type="submit"
                className="gold-button w-full py-3 rounded-lg font-bold"
              >
                {editingEvent
                  ? "Save Changes"
                  : "Create Event"}
              </button>

              {editingEvent && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingEvent(null);
                    setPreviewImage("");
                  }}
                  className="w-full mt-3 bg-gray-600 py-3 rounded-lg"
                >
                  Cancel Edit
                </button>
              )}

            </form>

            {message && (
              <div className="mt-4 text-green-400">
                {message}
              </div>
            )}

          </div>

          <div className="glass-card p-8">

            <h2 className="text-3xl font-bold mb-6">
              Existing Events
            </h2>

            <div className="grid md:grid-cols-2 gap-6">

              {events.map((event) => (
                <div
                  key={event.id}
                  className="glass-card p-5"
                >
                  <h3 className="text-2xl font-bold">
                    {event.title}
                  </h3>

                  <p className="mt-2">
                    {event.description}
                  </p>

                  <p className="mt-3">
                    🎭 {event.category}
                  </p>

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
                    🎫 {event.remaining}/
                    {event.capacity}
                  </p>
                  <div className="mt-3 text-sm">
  <p>
    ⭐⭐⭐⭐⭐{" "}
    {ratingStats[event.id]
      ?.fiveStar || 0}
  </p>

  <p>
    ⭐⭐⭐⭐{" "}
    {ratingStats[event.id]
      ?.fourStar || 0}
  </p>

  <p>
    ⭐⭐⭐{" "}
    {ratingStats[event.id]
      ?.threeStar || 0}
  </p>

  <p>
    ⭐⭐{" "}
    {ratingStats[event.id]
      ?.twoStar || 0}
  </p>

  <p>
    ⭐{" "}
    {ratingStats[event.id]
      ?.oneStar || 0}
  </p>

  <p className="font-bold mt-2">
    Average:{" "}
    {ratingStats[event.id]
      ?.average || 0}/5
  </p>

  <p>
    Total Ratings:{" "}
    {ratingStats[event.id]
      ?.count || 0}
  </p>
</div>

                  <p>
                    📅{" "}
                    {new Date(
                      event.startDate
                    ).toLocaleString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                        hour12: true,
                      }
                    )}
                  </p>

                  <div className="mt-4 flex gap-2">

                    <button
                      type="button"
                      onClick={() =>
                        editEvent(event)
                      }
                      className="bg-blue-600 px-4 py-2 rounded"
                    >
                      Edit Event
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteEvent(event.id)
                      }
                      className="bg-red-600 px-4 py-2 rounded"
                    >
                      Delete Event
                    </button>

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>
      </main>
    );
  }