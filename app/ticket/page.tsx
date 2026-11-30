"use client";

export default function TicketPage() {
  return (
    <main className="max-w-4xl mx-auto">

      <div className="glass-card p-10">

        <h1 className="text-5xl font-bold luxury-title mb-8">
          Booking Confirmed
        </h1>

        <div className="space-y-4 text-lg">

          <p>
            Booking ID:
            {" "}
            BK2026-1001
          </p>

          <p>
            Event:
            {" "}
            Hyderabad Music Festival
          </p>

          <p>
            Venue:
            {" "}
            HITEX Exhibition Center
          </p>

          <p>
            City:
            {" "}
            Hyderabad
          </p>

          <p>
            Seats:
            {" "}
            A1, A2, A3
          </p>

          <p>
            Amount:
            {" "}
            ₹2997
          </p>

          <p>
            Date:
            {" "}
            30 Nov 2026, 7:30 PM
          </p>

        </div>

        <div className="mt-10 flex justify-center">

          <div className="bg-white p-4 rounded-xl">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=BK2026-1001"
              alt="QR Ticket"
            />
          </div>

        </div>

        <button
          className="gold-button w-full mt-8 py-3 rounded-lg font-bold"
          onClick={() => window.print()}
        >
          Download Ticket
        </button>

      </div>

    </main>
  );
}