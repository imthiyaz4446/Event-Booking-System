import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { userId, eventId, quantity } = await req.json();

    const expiresAt = new Date(
      Date.now() + 2 * 60 * 1000
    );

    const hold = await prisma.hold.create({
      data: {
        userId,
        eventId,
        quantity,
        expiresAt,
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