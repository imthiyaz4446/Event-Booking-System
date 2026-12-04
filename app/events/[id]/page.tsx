"use client";

import { useEffect, useState } from "react";

export default function EventDetailsPage() {
 const [event, setEvent] = useState<any>(null);

 const [showRatingModal, setShowRatingModal] =
  useState(false);

const [userRating, setUserRating] =
  useState(0);

const [averageRating, setAverageRating] =
  useState<number>(0);

const [totalRatings, setTotalRatings] =
  useState<number>(0);
  
  const [ratingStats, setRatingStats] =
  useState<any>(null);

useEffect(() => {
  loadEvent();
  loadRatings();
}, []);

async function loadEvent() {
  const eventId =
    window.location.pathname.split("/").pop();

  const response =
    await fetch("/api/events");

  const data =
    await response.json();

  const found =
    data.events?.find(
      (e: any) => e.id === eventId
    );

  setEvent(found);
}

async function loadRatings() {
  const eventId =
    window.location.pathname.split("/").pop();

  const response =
    await fetch(
      `/api/rating?eventId=${eventId}`
    );

  const data =
    await response.json();

  setAverageRating(
    data.average || 0
  );

  setTotalRatings(
    data.count || 0
  );
  setRatingStats(data);
}


if (!event) {
  return (
    <main className="min-h-screen flex items-center justify-center text-white">
      Loading Event...
    </main>
  );
}

const eventEnded =
  new Date(event.endDate) <
  new Date();

const housefull =
  event.remaining <= 0;
const posterImage =
  event.imageUrl?.trim()
    ? event.imageUrl
    : "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop";
  return (
    
    <main className="bg-[#111] min-h-screen">

      {/* HERO SECTION */}

      <section className="relative h-[650px] overflow-hidden">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${posterImage})`,
          }}
        />

        <div className="absolute inset-0 bg-black/75" />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-10 h-full flex items-center justify-between">

          {/* LEFT POSTER */}

          <div className="flex gap-10 items-start">

            <div>

              <img
                src={posterImage}
                alt={event.title}
                className="
                  w-[280px]
                  h-[420px]
                  object-cover
                  rounded-3xl
                  shadow-2xl
                "
              />

              <div className="bg-black text-center py-3 rounded-b-2xl">
                In Event
              </div>

            </div>

            {/* CONTENT */}

            <div className="max-w-3xl">

           <h1
  className="
  text-3xl
  lg:text-4xl
  font-bold
  mb-3
  leading-tight
  max-w-[700px]
"
>
  {event.title}
</h1>

              {/* Rating Card */}

              <div
                className="
                bg-black/80
                border
                border-white/20
                rounded-2xl
                p-5
                flex
                justify-between
                items-center
                w-[420px]
                mb-6
              "
              >
                <div>
  <p className="text-3xl font-bold">
    ⭐ {averageRating ?? 0}/5
  </p>

 <p className="text-gray-400">
  {totalRatings ?? 0} Ratings
</p>

<p className="text-sm text-gray-400">
  ⭐⭐⭐⭐⭐ {ratingStats?.fiveStar || 0}
</p>

<p className="text-sm text-gray-400">
  ⭐⭐⭐⭐ {ratingStats?.fourStar || 0}
</p>
</div>

               <button
  onClick={() =>
    setShowRatingModal(true)
  }
  className="
    border
    border-white/30
    px-5
    py-2
    rounded-lg
    hover:bg-white/10
  "
>
  Rate Now
</button>

              </div>

             <p className="text-xl text-gray-200">
  {event.category}
</p>

              {/* TAGS */}

              {/* DETAILS */}

              <div className="mt-8 space-y-4 text-xl">

                <p>
                  📍 {event.venue}
                </p>

                <p>
                  🏙️ {event.city}
                </p>

                <p>
                  📅{" "}
                  {new Date(
                    event.startDate
                  ).toLocaleString()}
                </p>

                <p>
                  🎫 Available Seats:
                  {" "}
                  {event.remaining}
                </p>

                <p>
                  💰 ₹{event.price}
                </p>

              </div>

              {/* BOOK BUTTON */}

              {housefull ? (
  <button
    disabled
    className="
      mt-8
      bg-gray-600
      px-14
      py-4
      rounded-xl
      font-bold
      text-lg
      cursor-not-allowed
    "
  >
    HOUSEFULL
  </button>
) : eventEnded ? (
  <button
    disabled
    className="
      mt-8
      bg-gray-600
      px-14
      py-4
      rounded-xl
      font-bold
      text-lg
      cursor-not-allowed
    "
  >
    EVENT ENDED
  </button>
) : (
  <a
    href={`/book?eventId=${event.id}`}
  >
    <button
      className="
        mt-8
        bg-red-600
        hover:bg-red-700
        px-14
        py-4
        rounded-xl
        font-bold
        text-lg
      "
    >
      Book Tickets
    </button>
  </a>
)}
            </div>
          </div>

          {/* SHARE BUTTON */}

          <button
  onClick={async () => {
    const url =
      window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: event.title,
        text: event.title,
        url,
      });
    } else {
      await navigator.clipboard.writeText(
        url
      );

      alert(
        "Event link copied to clipboard."
      );
    }
  }}
  className="
    absolute
    top-10
    right-10
    bg-black/60
    px-5
    py-3
    rounded-xl
    border
    border-white/20
  "
>
  Share
</button>

        </div>

      </section>

      {/* ABOUT */}

      <section className="bg-white text-black py-14">

        <div className="max-w-7xl mx-auto px-10">

          <h2 className="text-4xl font-bold mb-6">
            About Event
          </h2>
          <h3 className="text-3xl font-bold mb-5">
  {event.title}
</h3>

          <p className="text-xl leading-10">
            {event.description ||
              "No description available."}
          </p>

        </div>

      </section>

      {/* EVENT INFO */}

      <section className="py-12">

        <div className="max-w-7xl mx-auto px-10">

          <h2 className="text-3xl font-bold mb-6">
            Event Information
          </h2>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="glass-card p-5 rounded-xl">
              Category: {event.category}
            </div>

            <div className="glass-card p-5 rounded-xl">
              Venue: {event.venue}
            </div>

            <div className="glass-card p-5 rounded-xl">
              City: {event.city}
            </div>

            <div className="glass-card p-5 rounded-xl">
              Price: ₹{event.price}
            </div>

            <div className="glass-card p-5 rounded-xl">
              Capacity: {event.capacity}
            </div>

            <div className="glass-card p-5 rounded-xl">
              Remaining: {event.remaining}
            </div>

          </div>

        </div>

      </section>
{showRatingModal && (
  <div
    className="
    fixed
    inset-0
    bg-black/70
    flex
    justify-center
    items-center
    z-50
  "
  >
    <div
      className="
      bg-[#1a1a1a]
      p-8
      rounded-2xl
      w-[400px]
    "
    >
      <h2 className="text-2xl font-bold mb-6">
        Rate Event
      </h2>

      <div className="flex gap-3 text-5xl mb-6">

        {[1, 2, 3, 4, 5].map(
          (star) => (
           <button
  key={star}
  onClick={() =>
    setUserRating(star)
  }
  className={`
    text-5xl
    transition
    ${
      star <= userRating
        ? "text-yellow-400"
        : "text-gray-500"
    }
  `}
>
  ★
</button>
          )
        )}

      </div>

      <div className="flex gap-3">

        <button
  onClick={async () => {

    const user =
      JSON.parse(
        sessionStorage.getItem(
          "user"
        ) || "{}"
      );

    await fetch(
      "/api/rating",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          userId: user.id,
          eventId: event.id,
          rating: userRating,
        }),
      }
    );

    await loadRatings();

    setShowRatingModal(false);
  }}
  className="
    bg-red-600
    px-5
    py-2
    rounded-lg
  "
>
  Submit
</button>

      </div>
    </div>
  </div>
)}
    </main>
  );
}