import Stripe from "stripe";
import { getAppUrl, getOrderForPayment } from "@/lib/payments/shared";
import type { PaymentProviderModule } from "@/lib/payments/types";
import { prisma } from "@/lib/prisma";

export function isStripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error("Stripe is not configured.");
  }

  return new Stripe(secretKey);
}

export const stripePaymentProvider: PaymentProviderModule = {
  provider: "STRIPE",
  async beginCheckout(orderId) {
    const stripe = getStripe();
    const order = await getOrderForPayment(orderId);
    const appUrl = getAppUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      client_reference_id: order.id,
      customer_email: order.customer.email,
      metadata: {
        order_id: order.id,
        order_number: order.orderNumber ?? "",
      },
      line_items: order.orderItems.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: order.currency.toLowerCase(),
          unit_amount: item.unitCents,
          product_data: {
            name: item.product.name,
            images: item.product.imageUrl ? [item.product.imageUrl] : undefined,
          },
        },
      })),
      success_url: `${appUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/checkout/cancel?order=${order.id}`,
    });

    await prisma.$transaction([
      prisma.paymentAttempt.create({
        data: {
          orderId: order.id,
          provider: "STRIPE",
          status: "PENDING",
          amountCents: order.totalCents,
          currency: order.currency,
          externalId: session.id,
          checkoutUrl: session.url,
          metadata: { stripeSessionId: session.id },
        },
      }),
      prisma.order.update({
        where: { id: order.id },
        data: {
          paymentProvider: "STRIPE",
          paymentStatus: "PENDING",
          status: "PENDING",
        },
      }),
    ]);

    return { redirectUrl: session.url ?? `/account/orders?order=${order.id}` };
  },
};

export async function reconcileStripeCheckoutSession(sessionId: string) {
  if (!isStripeConfigured()) {
    return null;
  }

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  const orderId = session.metadata?.order_id;

  if (!orderId) {
    return null;
  }

  const succeeded = session.payment_status === "paid";

  await prisma.$transaction([
    prisma.paymentAttempt.updateMany({
      where: {
        provider: "STRIPE",
        externalId: session.id,
      },
      data: {
        status: succeeded ? "SUCCEEDED" : "PENDING",
        metadata: {
          stripeSessionId: session.id,
          paymentStatus: session.payment_status,
          status: session.status,
        },
      },
    }),
    prisma.order.update({
      where: { id: orderId },
      data: succeeded
        ? {
            paymentStatus: "SUCCEEDED",
            status: "PAID",
          }
        : {
            paymentStatus: "PENDING",
          },
    }),
  ]);

  return orderId;
}

export function constructStripeWebhookEvent(
  payload: string,
  signature: string,
) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    throw new Error("Stripe webhook secret is not configured.");
  }

  return getStripe().webhooks.constructEvent(payload, signature, webhookSecret);
}
