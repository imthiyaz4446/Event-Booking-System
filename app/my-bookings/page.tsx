"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";

export default function MyBookings() {
  const [data, setData] =
  useState<any>(null);

const [user, setUser] =
  useState<any>(null);

const [isAdmin, setIsAdmin] =
  useState(false);

  const [message, setMessage] =
    useState("");
    
const [mounted, setMounted] =
  useState(false);

useEffect(() => {
  const currentUser = JSON.parse(
    sessionStorage.getItem("user") || "{}"
  );

  setUser(currentUser);

  setIsAdmin(
    currentUser?.role === "ADMIN"
  );

  setMounted(true);

  loadBookings();
}, []);

async function cancelBooking(
  bookingId: string
) {
  const response = await fetch(
    "/api/cancel-booking",
    {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        bookingId,
      }),
    }
  );

  const result =
    await response.json();

  setMessage(
    result.success
      ? "Booking cancelled"
      : result.error
  );

  loadBookings();
}
async function loadBookings() {
    const currentUser = JSON.parse(
  sessionStorage.getItem("user") || "{}"
);

if (!currentUser.id) return;

const response = await fetch(
  `/api/my-bookings/${currentUser.id}`
);
    const result =
      await response.json();

    setData(result);
  }
return (
  <main className="max-w-6xl mx-auto p-8">
    <h1 className="text-5xl font-bold luxury-title mb-8">
      My Bookings
    </h1>

    {message && (
      <div className="glass-card p-4 mb-6">
        {message}
      </div>
    )}

    {/* MY BOOKINGS */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {data?.myBookings?.map((booking: any) => (
        <div
          key={booking.id}
          className={`glass-card p-5 w-[360px] ${
            booking.status === "CANCELLED"
              ? "opacity-40 grayscale"
              : ""
          }`}
        >
          <h2 className="text-2xl font-bold mb-4 luxury-title">
            {booking.event?.title}
          </h2>

          <p className="text-gray-300 mb-3">
            👤 Name: {booking.user?.name}
          </p>

          <div className="space-y-3">
            <p>
              📅{" "}
              {new Date(
                booking.event?.startDate
              ).toLocaleDateString()}
            </p>

            <p>
              🕒{" "}
              {new Date(
                booking.event?.startDate
              ).toLocaleTimeString()}
            </p>

            <p>
              📍 {booking.event?.venue}
            </p>

            <p>
              🏙️ {booking.event?.city}
            </p>

            <p>
              🎟️ Quantity:{" "}
              {booking.quantity}
            </p>

            <p>
              💺 Seats:{" "}
              {booking.seats || "N/A"}
            </p>

            <p>
              💰 Total: ₹
              {booking.quantity *
                booking.event?.price}
            </p>

            <p
              className={`font-bold ${
                booking.status ===
                "CANCELLED"
                  ? "text-red-500"
                  : "text-green-400"
              }`}
            >
              🎫 Status:{" "}
              {booking.status}
            </p>

            <p className="text-xs text-gray-300 mt-3">
              Booking ID
            </p>

            <p className="font-mono text-sm text-amber-400 break-all">
              {booking.id}
            </p>

            <div className="mt-2">
              <div className="bg-white p-2 rounded inline-block">
                <QRCodeSVG
                  value={booking.id}
                  size={70}
                />
              </div>
            </div>

            {booking.status ===
              "CONFIRMED" &&
              booking.userId ===
                user?.id && (
                <button
                  onClick={() =>
                    cancelBooking(
                      booking.id
                    )
                  }
                  className="mt-5 bg-red-600 px-4 py-2 rounded"
                >
                  Cancel Booking
                </button>
              )}
          </div>
        </div>
      ))}
    </div>

    {/* USERS BOOKINGS */}
    {mounted && isAdmin && (
      <>
        <h2 className="text-3xl font-bold text-amber-400 mt-10 mb-6">
          Users Bookings
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.userBookings?.map(
            (booking: any) => (
              <div
                key={booking.id}
                className={`glass-card p-5 w-[360px] ${
                  booking.status ===
                  "CANCELLED"
                    ? "opacity-40 grayscale"
                    : ""
                }`}
              >
                <h2 className="text-2xl font-bold mb-4 luxury-title">
                  {booking.event?.title}
                </h2>

                <p className="text-gray-300 mb-3">
                  👤 Name:{" "}
                  {booking.user?.name}
                </p>

                <p>
                  💺 Seats:{" "}
                  {booking.seats ||
                    "N/A"}
                </p>

                <p
                  className={`font-bold ${
                    booking.status ===
                    "CANCELLED"
                      ? "text-red-500"
                      : "text-green-400"
                  }`}
                >
                  🎫 Status:{" "}
                  {booking.status}
                </p>
              </div>
            )
          )}
        </div>
      </>
    )}
  </main>
);
}