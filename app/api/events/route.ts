import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { title, description, capacity } = await req.json();

    const event = await prisma.event.create({
      data: {
        title,
        description,
        capacity,
      },
    });

    return NextResponse.json({
      success: true,
      event,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to create event" },
      { status: 500 }
    );
  }
}