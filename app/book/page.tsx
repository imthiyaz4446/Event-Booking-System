"use client";

import {
    useEffect,
    useMemo,
    useState,
} from "react";

export default function BookPage() {
    const [event, setEvent] = useState<any>(null);

    const [selectedSeats, setSelectedSeats] =
        useState<string[]>([]);

    const [availableSeats, setAvailableSeats] =
        useState<string[]>([]);

    const [bookedSeats, setBookedSeats] =
        useState<string[]>([]);

const [heldSeats, setHeldSeats] =
    useState<string[]>([]);

    const [message, setMessage] =
        useState("");

    const [loading, setLoading] =
        useState(false);

    const [holdTime, setHoldTime] =
        useState<number | null>(null);

    const [holdId, setHoldId] =
        useState<string | null>(null);

    const [showHoldCard, setShowHoldCard] =
        useState(false);

    const [currentUser, setCurrentUser] =
        useState<any>(null);

    useEffect(() => {
        loadEvent();

        const user =
            sessionStorage.getItem("user")

        if (user) {
            setCurrentUser(
                JSON.parse(user)
            );
        }
    }, []);

    useEffect(() => {
        if (holdTime === null) return;

        const timer = setInterval(() => {
            setHoldTime((prev) => {
                if (prev === null) {
                    return null;
                }

                if (prev <= 1) {
                    clearInterval(timer);

                    releaseHold();

                    return null;
                }

                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [holdTime]);

    async function loadEvent() {
        const params =
            new URLSearchParams(
                window.location.search
            );

        const eventId =
            params.get("eventId");

        if (!eventId) return;

        const response = await fetch(
            "/api/events"
        );

        const data =
            await response.json();
        const found =
            data.events?.find(
                (e: any) => e.id === eventId
            );

        setEvent(found);

        if (found) {

            const booked =
                found.bookings?.flatMap(
                    (booking: any) =>
                        booking.seats
                            ? booking.seats
                                .split(",")
                                .map((seat: string) =>
                                    seat.trim()
                                )
                            : []
                ) || [];

            setBookedSeats(booked);
            const held =
    found.holds?.flatMap(
        (hold: any) =>
            hold.seats
                ? hold.seats
                    .split(",")
                    .map((seat: string) =>
                        seat.trim()
                    )
                : []
    ) || [];

setHeldSeats(held);

            generateSeats(
                found.capacity
            );
        }

    }

    function generateSeats(
        capacity: number
    ) {
        const seats: string[] = [];

        let seatCount = 0;
        let rowIndex = 0;

        while (seatCount < capacity) {
            let rowName = "";

            let index = rowIndex;

            do {
                rowName =
                    String.fromCharCode(
                        65 + (index % 26)
                    ) + rowName;

                index =
                    Math.floor(index / 26) - 1;
            } while (index >= 0);

            for (
                let col = 1;
                col <= 10;
                col++
            ) {
                if (
                    seatCount >= capacity
                )
                    break;

                seats.push(
                    `${rowName}${col}`
                );

                seatCount++;
            }

            rowIndex++;
        }

        setAvailableSeats(seats);
    }

    function toggleSeat(
        seat: string
    ) {
        setSelectedSeats((prev) =>
            prev.includes(seat)
                ? prev.filter(
                    (s) => s !== seat
                )
                : [...prev, seat]
        );
    }

    const pricePerSeat =
        event?.price || 500;

    const totalPrice = useMemo(() => {
        return (
            selectedSeats.length *
            pricePerSeat
        );
    }, [
        selectedSeats,
        pricePerSeat,
    ]);

    async function confirmBooking() {
        try {
            if (!currentUser) {
                setMessage("Please login first");
                return;
            }

            if (!event) {
                setMessage("Event not found");
                return;
            }

            if (selectedSeats.length === 0) {
                setMessage("Please select seats");
                return;
            }

            setLoading(true);

            const holdResponse = await fetch(
                "/api/holds",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        userId: currentUser.id,
                        eventId: event.id,
                        quantity: selectedSeats.length,
                        seats: selectedSeats,
                    }),
                }
            );

            const holdData =
                await holdResponse.json();

            if (!holdData.success) {
                setMessage(
                    holdData.error ||
                    "Failed to create hold"
                );
                return;
            }

            setHoldTime(60);

            setHoldId(
                holdData.hold.id
            );

            setShowHoldCard(true);

            setMessage(
                "Seats held successfully"
            );

            setLoading(false);

            return;

        } catch (error) {
            console.error(error);

            setMessage(
                "Booking failed"
            );
        } finally {
            setLoading(false);
        }
    }

    async function confirmHeldBooking() {
        if (!holdId) return;

        const response = await fetch(
            "/api/confirm-booking",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    holdId,
                    idempotencyKey: crypto.randomUUID(),
                }),
            }
        );

        const data = await response.json();

        if (data.success) {
            setHoldId(null);

            setShowHoldCard(false);

            setHoldTime(null);

            setSelectedSeats([]);

            setMessage(
                "✅ Booking Confirmed"
            );

            loadEvent();
        }
    }

    async function releaseHold() {
        if (!holdId) return;

        await fetch(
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

        setShowHoldCard(false);
        setHoldTime(null);
        setSelectedSeats([]);

        setMessage("Hold Released");

        loadEvent();
    }
    return (
        <main className="max-w-7xl mx-auto">

            <div className="glass-card p-8">

                <h1 className="text-5xl font-bold luxury-title mb-4">
                    {event?.title ||
                        "Select Seats"}
                </h1>

                {event && (
                    <div className="mb-6 space-y-2">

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
                            🎫 Capacity:
                            {" "}
                            {event.capacity}
                        </p>

                    </div>
                )}

                <div className="bg-gray-700 rounded-full h-4 mb-8" />

                <p className="text-center mb-8 text-lg font-bold">
                    SCREEN
                </p>

                <div className="flex flex-wrap gap-2 justify-center">

                    {availableSeats.map(
                        (seat) => {
      const selected =
    selectedSeats.includes(
        seat
    );

const booked =
    bookedSeats.includes(
        seat
    );

const held =
    heldSeats.includes(
        seat
    );

                            return (
                                <button
                                    key={seat}
                                    onClick={() => {
                                        if (booked || held) return;

                                        toggleSeat(seat);
                                    }}
                                    className={`w-16 h-12 rounded-lg border font-bold ${booked
                                        ? "bg-gray-500 border-gray-300 text-white cursor-not-allowed opacity-70"
                                        : held
                                        ? "bg-yellow-500 border-yellow-300 text-black cursor-not-allowed"
                                        : selected
                                            ? "bg-blue-600"
                                            : "bg-green-600 hover:bg-green-500"
                                        }`}
                                >
                                    {seat}
                                </button>
                            );
                        }
                    )}

                </div>

            </div>
            <div className="flex justify-center gap-6 mt-6 text-sm">

    <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-green-600 rounded"></div>
        Available
    </div>

    <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-blue-600 rounded"></div>
        Selected
    </div>

    <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-yellow-500 rounded"></div>
        Held
    </div>

    <div className="flex items-center gap-2">
        <div className="w-4 h-4 bg-gray-400 rounded"></div>
        Booked
    </div>

</div>
            <div className="glass-card mt-8 p-6">

                <h2 className="text-2xl font-bold mb-4">
                    Booking Summary
                </h2>
                {showHoldCard && (
                    <div className="mb-6 p-5 rounded-xl border border-amber-500 bg-amber-500/10">

                        <p className="text-center text-amber-400 mb-2">
                            Hold Expires In
                        </p>

                      <p className="text-center text-5xl font-bold text-red-400 mb-4">
    {String(
        Math.floor((holdTime ?? 0) / 60)
    ).padStart(2, "0")}
    :
    {String(
        (holdTime ?? 0) % 60
    ).padStart(2, "0")}
</p>

                        <div className="grid grid-cols-2 gap-3">

                            <button
                                onClick={
                                    confirmHeldBooking
                                }
                                className="bg-green-600 py-3 rounded-lg font-bold"
                            >
                                Confirm Booking
                            </button>

                            <button
                                onClick={releaseHold}
                                className="bg-red-600 py-3 rounded-lg font-bold"
                            >
                                Release Hold
                            </button>

                        </div>

                    </div>
                )}

                <div className="flex flex-wrap gap-2 mb-4">

                    {selectedSeats.map(
                        (seat) => (
                            <span
                                key={seat}
                                className="bg-blue-600 px-3 py-1 rounded"
                            >
                                {seat}
                            </span>
                        )
                    )}

                </div>

                <p>
                    Seats Count:
                    {" "}
                    {
                        selectedSeats.length
                    }
                </p>

                <p>
                    Price Per Seat:
                    {" "}
                    ₹
                    {pricePerSeat}
                </p>

                <p className="text-3xl font-bold luxury-title mt-3">
                    ₹{totalPrice}
                </p>

                <button
                    disabled={
                        selectedSeats.length ===
                        0 || loading
                    }
                    onClick={
                        confirmBooking
                    }
                    className="gold-button w-full mt-6 py-3 rounded-lg"
                >
                    {loading
                        ? "Processing..."
                        : "Confirm Booking"}
                </button>

                {message && (
                    <div className="mt-5">
                        {message}
                    </div>
                )}

            </div>

        </main>
    );
    }