import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const {
      userId,
      eventId,
      quantity,
      seats,
    } = await req.json();

 const event =
  await prisma.event.findUnique({
    where: {
      id: eventId,
    },
  });

if (!event) {
  return NextResponse.json(
    {
      error: "Event not found",
    },
    {
      status: 404,
    }
  );
}

if (
  new Date(event.endDate) <
  new Date()
) {
  return NextResponse.json(
    {
      error:
        "This event has already ended",
    },
    {
      status: 400,
    }
  );
}
    const requestedSeats =
      Array.isArray(seats)
        ? seats
        : [];

    const existingBookings =
      await prisma.booking.findMany({
        where: {
          eventId,
          status: "CONFIRMED",
        },
      });

    const bookedSeats =
      existingBookings.flatMap(
        (booking) =>
          booking.seats
            ? booking.seats.split(",")
            : []
      );

    const conflict =
      requestedSeats.some(
        (seat: string) =>
          bookedSeats.includes(seat)
      );

    if (conflict) {
      return NextResponse.json(
        {
          error:
            "One or more seats already booked",
        },
        {
          status: 400,
        }
      );
    }

if (event.remaining <= 0) {
  return NextResponse.json(
    {
      error: "Event is housefull",
    },
    {
      status: 400,
    }
  );
}
    if (
      event.remaining < quantity
    ) {
      return NextResponse.json(
        {
          error:
            "Not enough seats available",
        },
        {
          status: 400,
        }
      );
    }

    const booking =
      await prisma.booking.create({
        data: {
          userId,
          eventId,
          quantity,
          seats: requestedSeats
  .map((seat: string) =>
    seat.trim()
  )
  .join(","),
          status: "CONFIRMED",
        },
      });

    await prisma.event.update({
      where: {
        id: eventId,
      },
      data: {
        remaining: {
          decrement: quantity,
        },
      },
    });

    return NextResponse.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to create booking",
      },
      {
        status: 500,
      }
    );
  }
}
