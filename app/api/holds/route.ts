import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { userId, eventId, quantity } = await req.json();

    const updated = await prisma.event.updateMany({
      where: {
        id: eventId,
        remaining: {
          gte: quantity,
        },
      },
      data: {
        remaining: {
          decrement: quantity,
        },
      },
    });

    if (updated.count === 0) {
      return NextResponse.json(
        {
          error: "Not enough seats available",
        },
        {
          status: 400,
        }
      );
    }

    const expiresAt = new Date(
      Date.now() + 2 * 60 * 1000
    );

    const hold = await prisma.hold.create({
      data: {
        userId,
        eventId,
        quantity,
        expiresAt,
        status: "ACTIVE",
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
