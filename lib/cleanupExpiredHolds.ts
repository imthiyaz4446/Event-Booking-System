import { prisma } from "@/lib/prisma";

export async function cleanupExpiredHolds() {
  const expiredHolds = await prisma.hold.findMany({
    where: {
      status: "ACTIVE",
      expiresAt: {
        lt: new Date(),
      },
    },
  });

  for (const hold of expiredHolds) {
    await prisma.event.update({
      where: {
        id: hold.eventId,
      },
      data: {
        remaining: {
          increment: hold.quantity,
        },
      },
    });

    await prisma.hold.update({
      where: {
        id: hold.id,
      },
      data: {
        status: "EXPIRED",
      },
    });
  }
}