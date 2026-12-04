import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const expiredHolds = await prisma.hold.findMany({
      where: {
        status: "ACTIVE",
        expiresAt: {
          lt: new Date(),
        },
      },
    });

    for (const hold of expiredHolds) {
      await prisma.$transaction(async (tx: any) => {
        const event = await tx.event.findUnique({
          where: {
            id: hold.eventId,
          },
        });

        if (!event) return;

        const newRemaining = Math.min(
          event.capacity,
          event.remaining + hold.quantity
        );

        await tx.event.update({
          where: {
            id: hold.eventId,
          },
          data: {
            remaining: newRemaining,
          },
        });

        await tx.hold.update({
          where: {
            id: hold.id,
          },
          data: {
            status: "EXPIRED",
          },
        });
      });
    }

  const events = await prisma.event.findMany({
  include: {
    bookings: {
      where: {
        status: "CONFIRMED",
      },
    },

    holds: {
      where: {
        status: "ACTIVE",
        expiresAt: {
          gt: new Date(),
        },
      },
    },
  },
  orderBy: {
    startDate: "asc",
  },
});

    return NextResponse.json({
      success: true,
      events,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch events",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req: Request) {
  try {
    const {
      title,
      description,
      category,
      venue,
      city,
      imageUrl,
      startDate,
      endDate,
      price,
      featured,
      capacity,
    } = await req.json();

    const event = await prisma.event.create({
      data: {
        title,
        description,
        category,
        venue,
        city,
        imageUrl,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        price: Number(price),
        featured: Boolean(featured),
        capacity: Number(capacity),
        remaining: Number(capacity),
      },
    });

    return NextResponse.json({
      success: true,
      event,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to create event",
      },
      {
        status: 500,
      }
    );
  }
}

export async function PUT(req: Request) {
  try {
    const {
      id,
      title,
      description,
      category,
      venue,
      city,
      imageUrl,
      startDate,
      endDate,
      price,
      featured,
      capacity,
    } = await req.json();

    const event = await prisma.event.update({
      where: {
        id,
      },
      data: {
        title,
        description,
        category,
        venue,
        city,
        imageUrl,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        price: Number(price),
        featured: Boolean(featured),
        capacity: Number(capacity),
      },
    });

    return NextResponse.json({
      success: true,
      event,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to update event",
      },
      {
        status: 500,
      }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const { eventId } = await req.json();

    await prisma.hold.deleteMany({
      where: {
        eventId,
      },
    });

    await prisma.booking.deleteMany({
      where: {
        eventId,
      },
    });

    await prisma.event.delete({
      where: {
        id: eventId,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Event deleted",
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete event",
      },
      {
        status: 500,
      }
    );
  }
}