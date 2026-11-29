import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { userId, eventId, quantity } = await req.json();

    if (!userId || !eventId || !quantity || quantity < 1) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const hold = await prisma.$transaction(
      async (tx) => {
        const updated = await tx.event.updateMany({
          where: {
            id: eventId,
            remaining: { gte: quantity },
          },
          data: {
            remaining: { decrement: quantity },
          },
        });

        if (updated.count === 0) {
          throw new Error("SOLD_OUT");
        }

        const expiresAt = new Date(Date.now() + 2 * 60 * 1000);

        return tx.hold.create({
          data: {
            userId,
            eventId,
            quantity,
            expiresAt,
            status: "ACTIVE",
          },
        });
      },
      {
        maxWait: 10000,
        timeout: 10000,
      }
    );

    return NextResponse.json({ success: true, hold });
  } catch (error: any) {
    if (error.message === "SOLD_OUT") {
      return NextResponse.json(
        { error: "Not enough seats available" },
        { status: 400 }
      );
    }
    console.error(error);
    return NextResponse.json(
      { error: "Failed to create hold" },
      { status: 500 }
    );
  }
}