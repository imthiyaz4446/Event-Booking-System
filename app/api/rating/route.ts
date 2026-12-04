import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const {
      userId,
      eventId,
      rating,
    } = await req.json();

    const existing =
      await prisma.rating.findUnique({
        where: {
          userId_eventId: {
            userId,
            eventId,
          },
        },
      });

    if (existing) {
      await prisma.rating.update({
        where: {
          userId_eventId: {
            userId,
            eventId,
          },
        },
        data: {
          rating,
        },
      });
    } else {
      await prisma.rating.create({
        data: {
          userId,
          eventId,
          rating,
        },
      });
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } =
      new URL(req.url);

    const eventId =
      searchParams.get("eventId");

    if (!eventId) {
      return NextResponse.json({
        average: 0,
        count: 0,
      });
    }

    const ratings =
      await prisma.rating.findMany({
        where: {
          eventId,
        },
      });

    const count = ratings.length;

    const average =
      count === 0
        ? 0
        : Number(
            (
              ratings.reduce(
                (sum, r) =>
                  sum + r.rating,
                0
              ) / count
            ).toFixed(1)
          );

    const fiveStar =
      ratings.filter(
        (r) => r.rating === 5
      ).length;

    const fourStar =
      ratings.filter(
        (r) => r.rating === 4
      ).length;

    const threeStar =
      ratings.filter(
        (r) => r.rating === 3
      ).length;

    const twoStar =
      ratings.filter(
        (r) => r.rating === 2
      ).length;

    const oneStar =
      ratings.filter(
        (r) => r.rating === 1
      ).length;

    return NextResponse.json({
      average,
      count,
      fiveStar,
      fourStar,
      threeStar,
      twoStar,
      oneStar,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      average: 0,
      count: 0,
      fiveStar: 0,
      fourStar: 0,
      threeStar: 0,
      twoStar: 0,
      oneStar: 0,
    });
  }
}