import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const twoDaysAgo = new Date(
      Date.now() -
      2 * 24 * 60 * 60 * 1000
    );

    const deletedBookings =
      await prisma.booking.deleteMany({
        where: {
          status: "CANCELLED",

          createdAt: {
            lt: twoDaysAgo,
          },
        },
      });

    return NextResponse.json({
      success: true,
      deleted: deletedBookings.count,
      message:
        "Old cancelled bookings cleaned successfully",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Cleanup failed",
      },
      {
        status: 500,
      }
    );
  }
}