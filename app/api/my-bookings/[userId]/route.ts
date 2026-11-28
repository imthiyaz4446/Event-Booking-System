import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ userId: string }> }
) {
  const { userId } = await params;

  const holds = await prisma.hold.findMany({
    where: {
      userId,
    },
  });

  const bookings = await prisma.booking.findMany({
    where: {
      userId,
    },
  });

  return NextResponse.json({
    success: true,
    holds,
    bookings,
  });
}