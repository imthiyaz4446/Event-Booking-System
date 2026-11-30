import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const {
      userId,
      eventId,
      quantity,
    } = await req.json();

    const event =
      await prisma.event.findUnique({
        where: {
          id: eventId,
        },
      });

    if (!event) {
      return NextResponse.json(
        { error: "Event not found" },
        { status: 404 }
      );
    }

    if (event.remaining < quantity) {
      return NextResponse.json(
        { error: "Not enough seats" },
        { status: 400 }
      );
    }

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

    const hold = await prisma.hold.create({
      data: {
        userId,
        eventId,
        quantity,
        expiresAt: new Date(
          Date.now() + 2 * 60 * 1000
        ),
      },
    });

    return NextResponse.json({
      success: true,
      hold,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create hold" },
      { status: 500 }
    );
  }
}