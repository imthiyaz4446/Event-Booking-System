import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { bookingId } = await req.json();

    const booking = await prisma.booking.findUnique({
      where: {
        id: bookingId,
      },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "Booking not found" },
        { status: 404 }
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        { error: "Booking already cancelled" },
        { status: 400 }
      );
    }

    await prisma.$transaction(async (tx) => {
      const event = await tx.event.findUnique({
        where: {
          id: booking.eventId,
        },
      });

      if (!event) {
        throw new Error("Event not found");
      }

      const newRemaining = Math.min(
        event.capacity,
        event.remaining + booking.quantity
      );

      const updatedEvent = await tx.event.update({
  where: {
    id: booking.eventId,
  },
  data: {
    remaining: newRemaining,
  },
});

console.log(
  "Booking Cancel:",
  booking.id,
  "Qty:",
  booking.quantity,
  "Old Remaining:",
  event.remaining,
  "New Remaining:",
  updatedEvent.remaining
);

      await tx.booking.update({
        where: {
          id: booking.id,
        },
        data: {
          status: "CANCELLED",
        },
      });
    });

    return NextResponse.json({
      success: true,
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to cancel booking",
      },
      {
        status: 500,
      }
    );
  }
}
