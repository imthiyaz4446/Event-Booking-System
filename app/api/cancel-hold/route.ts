import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { holdId } = await req.json();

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
      return NextResponse.json(
        { error: "Hold already processed" },
        { status: 400 }
      );
    }

    await prisma.$transaction(async (tx: any) => {
      await tx.event.update({
        where: {
          id: hold.eventId,
        },
        data: {
          remaining: {
            increment: hold.quantity,
          },
        },
      });

      await tx.hold.update({
        where: {
          id: hold.id,
        },
        data: {
          status: "CANCELLED",
        },
      });
    });

    return NextResponse.json({
      success: true,
      message: "Hold cancelled successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to cancel hold" },
      { status: 500 }
    );
  }
}