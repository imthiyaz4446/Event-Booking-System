import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const {
      userId,
      eventId,
      quantity,
      idempotencyKey,
    } = await req.json();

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

    const booking = await prisma.booking.create({
      data: {
        userId,
        eventId,
        quantity,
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