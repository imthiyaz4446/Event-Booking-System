"use client";

import { useState } from "react";

export default function MyBookings() {
  const [userId, setUserId] = useState("");
  const [data, setData] = useState<any>(null);

  async function loadBookings() {
    const response = await fetch(
      `/api/my-bookings/${userId}`
    );

    const result = await response.json();

    setData(result);
  }

  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        My Bookings
      </h1>

      <input
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        placeholder="Enter User ID"
        className="border p-2 rounded mr-2 text-black"
      />

      <button
        onClick={loadBookings}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Load
      </button>

      {data && (
        <div className="mt-6">
          <h2 className="text-xl font-bold mb-3">
            Bookings
          </h2>

          <pre className="bg-gray-100 p-4 rounded overflow-auto text-black">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </main>
  );
}
