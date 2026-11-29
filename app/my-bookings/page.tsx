"use client";

import { useState } from "react";

export default function MyBookings() {
  const [userId, setUserId] = useState("");
  const [data, setData] = useState<any>(null);
  const [message, setMessage] = useState("");

  async function loadBookings() {
    const response = await fetch(
      `/api/my-bookings/${userId}`
    );

    const result = await response.json();

    setData(result);
  }

  async function cancelBooking(bookingId: string) {
    const response = await fetch(
      "/api/cancel-booking",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookingId,
        }),
      }
    );

    const result = await response.json();

    setMessage(
      result.success
        ? "Booking cancelled"
        : result.error
    );

    loadBookings();
  }

  async function cancelHold(holdId: string) {
    const response = await fetch(
      "/api/cancel-hold",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          holdId,
        }),
      }
    );

    const result = await response.json();

    setMessage(
      result.success
        ? "Hold cancelled"
        : result.error
    );

    loadBookings();
  }

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        My Bookings
      </h1>

      <div className="mb-6">
        <input
          value={userId}
          onChange={(e) =>
            setUserId(e.target.value)
          }
          placeholder="Enter User ID"
          className="border p-2 rounded mr-2 text-black"
        />

        <button
          onClick={loadBookings}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Load
        </button>
      </div>

      {message && (
        <div className="mb-4 p-3 bg-green-100 text-black rounded">
          {message}
        </div>
      )}

      {data?.bookings?.map((booking: any) => (
        <div
          key={booking.id}
          className="border rounded p-4 mb-4 bg-white text-black"
        >
          <p>Booking ID: {booking.id}</p>
          <p>Status: {booking.status}</p>

          {booking.status === "CONFIRMED" && (
            <button
              onClick={() =>
                cancelBooking(booking.id)
              }
              className="mt-3 bg-red-600 text-white px-4 py-2 rounded"
            >
              Cancel Booking
            </button>
          )}
        </div>
      ))}

      {data?.holds?.map((hold: any) => (
        <div
          key={hold.id}
          className="border rounded p-4 mb-4 bg-white text-black"
        >
          <p>Hold ID: {hold.id}</p>
          <p>Status: {hold.status}</p>

          {hold.status === "ACTIVE" && (
            <button
              onClick={() =>
                cancelHold(hold.id)
              }
              className="mt-3 bg-orange-600 text-white px-4 py-2 rounded"
            >
              Cancel Hold
            </button>
          )}
        </div>
      ))}
    </main>
  );
}