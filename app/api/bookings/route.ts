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

    const booking = await prisma.booking.create({
      data: {
        userId,
        eventId,
        quantity,
        seats: Array.isArray(seats)
          ? seats.join(",")
          : seats,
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
        error: "Failed to create booking",
      },
      {
        status: 500,
      }
    );
  }
}