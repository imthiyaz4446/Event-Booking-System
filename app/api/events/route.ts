import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { title, description, capacity } = await req.json();

    const event = await prisma.event.create({
      data: {
        title,
        description,
        capacity,
        remaining: capacity,
      },
    });

    return NextResponse.json({ success: true, event });
  } catch (error) {
    console.error("EVENTS POST ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create event", detail: String(error) },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const events = await prisma.event.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, events });
  } catch (error) {
    console.error("EVENTS GET ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch events", detail: String(error) },
      { status: 500 }
    );
  }
}