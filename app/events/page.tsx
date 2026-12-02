"use client";

import { useEffect, useMemo, useState } from "react";

export default function EventsPage() {
    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] =
        useState("All");

    const [currentUser, setCurrentUser] =
        useState<any>(null);

    useEffect(() => {
        const storedUser =
            sessionStorage.getItem("user")

        if (storedUser) {
            setCurrentUser(
                JSON.parse(storedUser)
            );
        }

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
        return events.filter((event) => {

            const matchesSearch =
                event.title
                    ?.toLowerCase()
                    .includes(search.toLowerCase());

            const matchesCategory =
                selectedCategory === "All" ||
                event.category === selectedCategory;

            return (
                matchesSearch &&
                matchesCategory
            );
        });
    }, [
        events,
        search,
        selectedCategory,
    ]);

    return (
        <main>

            <section className="rounded-3xl overflow-hidden mb-10 glass-card p-12">
                <div className="max-w-3xl">

                    <h1 className="text-6xl font-bold luxury-title mb-6">
                        Event Booking System
                    </h1>
                    {currentUser && (
                        <div className="mb-6">

                            <h2 className="text-2xl font-semibold">
                                Hi {currentUser.name} 👋
                            </h2>

                            <p className="text-gray-400">
                                {currentUser.role === "ADMIN"
                                    ? "Admin"
                                    : "Welcome"}
                            </p>

                        </div>
                    )}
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

                    {[
                        "All",
                        "Music",
                        "Sports",
                        "Technology",
                        "Movie",
                        "Gaming",
                        "Workshop",
                        "Conference",
                    ].map((category) => (

                        <button
                            key={category}
                            onClick={() =>
                                setSelectedCategory(category)
                            }
                            className={`px-4 py-2 rounded-full transition ${selectedCategory === category
                                    ? "bg-amber-500 text-black"
                                    : "glass-card"
                                }`}
                        >
                            {category}
         </button>

))}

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
                        <a
                            key={event.id}
                            href={`/events/${event.id}`}
                            className="block"
                        >
                            <div className="event-card glass-card overflow-hidden hover:scale-105 transition duration-300 cursor-pointer">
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

                                    <div className="space-y-2 text-sm">

                                        <p>🎭 {event.category}</p>

                                        <p>📍 {event.venue}</p>

                                        <p>🏙️ {event.city}</p>

                                        <p>💰 ₹{event.price}</p>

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

                                </div>

                            </div>

                        </a>
                                                                ))}
                </div>
            )}

        </section>

    </main>
  );
}
