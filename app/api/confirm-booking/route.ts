import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { holdId, idempotencyKey } =
      await req.json();

    const existingKey =
      await prisma.idempotencyKey.findUnique({
        where: {
          key: idempotencyKey,
        },
      });

    if (existingKey) {
      return NextResponse.json({
        success: true,
        message: "Request already processed",
      });
    }

    const hold = await prisma.hold.findUnique({
      where: {
        id: holdId,
      },
    });

    if (!hold) {
      return NextResponse.json(
        { error: "Hold not found" },
        { status: 404 }
      );
    }

    if (hold.status !== "ACTIVE") {
      if (
  hold.expiresAt < new Date()
) {
  return NextResponse.json(
    {
      error: "Hold expired",
    },
    {
      status: 400,
    }
  );
}
      return NextResponse.json(
        { error: "Hold already processed" },
        { status: 400 }
      );
    }
const existingBooking =
  await prisma.booking.findFirst({
    where: {
      eventId: hold.eventId,
      seats: hold.seats,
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
    const booking = await prisma.booking.create({
  data: {
    userId: hold.userId,
    eventId: hold.eventId,
    quantity: hold.quantity,

    seats: hold.seats,
  },
});

    await prisma.hold.update({
      where: {
        id: hold.id,
      },
      data: {
        status: "CONFIRMED",
      },
    });

    await prisma.idempotencyKey.create({
      data: {
        key: idempotencyKey,
        bookingId: booking.id,
      },
    });

    return NextResponse.json({
      success: true,
      booking,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to confirm booking" },
      { status: 500 }
    );
  }
}