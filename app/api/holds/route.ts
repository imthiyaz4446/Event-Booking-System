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

    if (
      quantity === undefined ||
      quantity === null ||
      Number.isNaN(Number(quantity))
    ) {
      return NextResponse.json(
        {
          error: "Quantity is required",
        },
        {
          status: 400,
        }
      );
    }

    if (Number(quantity) <= 0) {
      return NextResponse.json(
        {
          error: "Quantity must be greater than zero",
        },
        {
          status: 400,
        }
      );
    }

    if (Number(quantity) > 1000) {
      return NextResponse.json(
        {
          error: "Quantity is too large",
        },
        {
          status: 400,
        }
      );
    }

    const event = await prisma.event.findUnique({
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

    if (event.remaining < Number(quantity)) {
      return NextResponse.json(
        {
          error: "Not enough seats",
        },
        {
          status: 400,
        }
      );
    }
const seatString = Array.isArray(seats)
  ? seats.join(",")
  : null;

const existingHold =
  await prisma.hold.findFirst({
    where: {
      eventId,
      seats: seatString,
      status: "ACTIVE",
      expiresAt: {
        gt: new Date(),
      },
    },
  });

if (existingHold) {
  return NextResponse.json(
    {
      error: "Seat already held",
    },
    {
      status: 400,
    }
  );
}

const existingBooking =
  await prisma.booking.findFirst({
    where: {
      eventId,
      seats: seatString,
      status: "CONFIRMED",
    },
  });

if (existingBooking) {
  return NextResponse.json(
    {
      error: "Seat already booked",
    },
    {
      status: 400,
    }
  );
}
    await prisma.event.update({
      where: {
        id: eventId,
      },
      data: {
        remaining: {
          decrement: Number(quantity),
        },
      },
    });

    const hold = await prisma.hold.create({
  data: {
    userId,
    eventId,
    quantity: Number(quantity),

    seats: Array.isArray(seats)
      ? seats.join(",")
      : null,

        expiresAt: new Date(
  Date.now() + 60 * 1000
),

        // PRODUCTION VALUE
        // expiresAt: new Date(
        //   Date.now() + 2 * 60 * 1000
        // ),
      },
    });

    return NextResponse.json({
      success: true,
      hold,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to create hold",
      },
      {
        status: 500,
      }
    );
  }
}