import { prisma } from "@/lib/prisma";

export async function getOrderForPayment(orderId: string) {
  return prisma.order.findUniqueOrThrow({
    where: { id: orderId },
    include: {
      customer: { select: { email: true, name: true } },
      orderItems: {
        include: {
          product: {
            select: {
              name: true,
              imageUrl: true,
            },
          },
        },
      },
    },
  });
}

export function getAppUrl() {
  return process.env.APP_URL ?? "http://localhost:3000";
}
