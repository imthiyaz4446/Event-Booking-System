"use client";

import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    try {
      const response = await fetch("/api/events");
      const data = await response.json();

      setEvents(data.events || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredEvents = useMemo(() => {
    return events.filter((event) =>
      event.title
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [events, search]);

  return (
    <main>

      <section className="rounded-3xl overflow-hidden mb-10 glass-card p-12">
        <div className="max-w-3xl">

          <h1 className="text-6xl font-bold luxury-title mb-6">
            Event Booking System
          </h1>

          <p className="text-xl text-gray-300 mb-8">
            Discover concerts, sports,
            workshops, conferences and
            unforgettable experiences.
          </p>

          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full p-4 rounded-xl"
          />

        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-3xl font-bold mb-4">
          Categories
        </h2>

        <div className="flex gap-3 flex-wrap">

          <span className="glass-card px-4 py-2">
            Music
          </span>

          <span className="glass-card px-4 py-2">
            Sports
          </span>

          <span className="glass-card px-4 py-2">
            Technology
          </span>

          <span className="glass-card px-4 py-2">
            Movie
          </span>

          <span className="glass-card px-4 py-2">
            Gaming
          </span>

          <span className="glass-card px-4 py-2">
            Workshop
          </span>

          <span className="glass-card px-4 py-2">
            Conference
          </span>

        </div>
      </section>

      <section>

        <div className="flex justify-between items-center mb-8">

          <h2 className="text-4xl font-bold">
            Featured Events
          </h2>

          <p className="text-gray-400">
            {filteredEvents.length} Events
          </p>

        </div>

        {loading ? (
          <p>Loading events...</p>
        ) : filteredEvents.length === 0 ? (
          <div className="glass-card p-8 text-center">
            No Events Found
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">

            {filteredEvents.map((event) => (
              <div
                key={event.id}
                className="event-card glass-card overflow-hidden"
              >

                <img
                  src={
                    event.imageUrl ||
                    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop"
                  }
                  alt={event.title}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">

                  {event.featured && (
                    <div className="inline-block bg-amber-500 text-black px-3 py-1 rounded-full text-sm font-bold mb-3">
                      Featured
                    </div>
                  )}

                  <h3 className="text-2xl font-bold mb-2">
                    {event.title}
                  </h3>

                  <p className="text-gray-400 mb-4">
                    {event.description}
                  </p>

                  <div className="space-y-2 text-sm">

                    <p>
                      🎭 {event.category}
                    </p>

                    <p>
                      📍 {event.venue}
                    </p>

                    <p>
                      🏙️ {event.city}
                    </p>

                    <p>
                      🎫 Seats:
                      {" "}
                      {event.remaining}/
                      {event.capacity}
                    </p>

                    <p>
                      💰 ₹{event.price}
                    </p>

                    <p>
                      📅{" "}
                      {event.startDate
                        ? new Date(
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
                          )
                        : "TBA"}
                    </p>

                  </div>

                  <a
                    href={`/book?eventId=${event.id}`}
                    className="block"
                  >
                    <button className="gold-button w-full py-3 rounded-lg mt-5 font-bold">
                      Book Ticket
                    </button>
                  </a>

                </div>

              </div>
            ))}

          </div>
        )}

      </section>

    </main>
  );
}