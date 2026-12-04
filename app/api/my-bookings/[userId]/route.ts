import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: Request,
  {
    params,
  }: {
    params: Promise<{ userId: string }>;
  }
) {
  const { userId } = await params;

  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  const isAdmin =
    user?.role === "ADMIN";

  const holds = await prisma.hold.findMany({
    where: {
      ...(isAdmin
        ? {}
        : { userId }),

      status: "ACTIVE",
    },
    include: {
      event: true,
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  const oneDayAgo = new Date(
  Date.now() - 24 * 60 * 60 * 1000
);

const bookings = await prisma.booking.findMany({
  where: {
    ...(isAdmin
      ? {}
      : {
          userId,
        }),

    OR: [
      {
        status: "CONFIRMED",
      },
      {
        status: "CANCELLED",
        updatedAt: {
          gte: oneDayAgo,
        },
      },
    ],
  },

  include: {
    event: true,
    user: true,
  },

  orderBy: {
    createdAt: "desc",
  },
});

  const myBookings = bookings.filter(
  (booking) =>
    booking.userId === userId
);

const userBookings = bookings.filter(
  (booking) =>
    booking.userId !== userId
);

return NextResponse.json({
  success: true,
  isAdmin,
  holds,
  myBookings,
  userBookings,
});
}