import { getOrderForPayment } from "@/lib/payments/shared";
import type { PaymentProviderModule } from "@/lib/payments/types";
import { prisma } from "@/lib/prisma";

export const mockPaymentProvider: PaymentProviderModule = {
  provider: "MOCK",
  async beginCheckout(orderId) {
    const order = await getOrderForPayment(orderId);

    await prisma.$transaction([
      prisma.paymentAttempt.create({
        data: {
          orderId: order.id,
          provider: "MOCK",
          status: "SUCCEEDED",
          amountCents: order.totalCents,
          currency: order.currency,
          externalId: `mock_${order.id}`,
          metadata: { simulated: true },
        },
      }),
      prisma.order.update({
        where: { id: order.id },
        data: {
          paymentProvider: "MOCK",
          paymentStatus: "SUCCEEDED",
          status: "PAID",
        },
      }),
    ]);

    return { redirectUrl: `/account/orders?order=${order.id}` };
  },
};
