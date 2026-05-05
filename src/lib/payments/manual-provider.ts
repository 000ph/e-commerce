import { getOrderForPayment } from "@/lib/payments/shared";
import type { PaymentProviderModule } from "@/lib/payments/types";
import { prisma } from "@/lib/prisma";

export const manualPaymentProvider: PaymentProviderModule = {
  provider: "MANUAL",
  async beginCheckout(orderId) {
    const order = await getOrderForPayment(orderId);

    await prisma.$transaction([
      prisma.paymentAttempt.create({
        data: {
          orderId: order.id,
          provider: "MANUAL",
          status: "PENDING",
          amountCents: order.totalCents,
          currency: order.currency,
          metadata: { instructions: "Pagamento manual pendente." },
        },
      }),
      prisma.order.update({
        where: { id: order.id },
        data: {
          paymentProvider: "MANUAL",
          paymentStatus: "PENDING",
          status: "PENDING",
        },
      }),
    ]);

    return { redirectUrl: `/account/orders?order=${order.id}` };
  },
};
