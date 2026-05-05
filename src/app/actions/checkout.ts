"use server";

import { redirect } from "next/navigation";
import type { PaymentProvider } from "@/generated/prisma/enums";
import { requireCustomer } from "@/lib/auth/current-customer";
import { createOrderNumber } from "@/lib/orders/order-number";
import { getPaymentProvider } from "@/lib/payments";
import { isStripeConfigured } from "@/lib/payments/stripe-provider";
import { prisma } from "@/lib/prisma";

const paymentProviders = new Set(["MOCK", "MANUAL", "STRIPE"]);

function parseProvider(value: FormDataEntryValue | null): PaymentProvider {
  const provider = String(value ?? "MOCK");
  return paymentProviders.has(provider)
    ? (provider as PaymentProvider)
    : "MOCK";
}

export async function createCheckoutAction(formData: FormData) {
  const customer = await requireCustomer("/");
  const productId = String(formData.get("productId") ?? "");
  const provider = parseProvider(formData.get("provider"));

  if (provider === "STRIPE" && !isStripeConfigured()) {
    redirect("/?payment=stripe-unavailable#catalog");
  }

  const product = await prisma.product.findFirst({
    where: {
      id: productId,
      isActive: true,
      stock: { gt: 0 },
    },
    select: {
      id: true,
      priceCents: true,
    },
  });

  if (!product) {
    redirect("/?checkout=unavailable#catalog");
  }

  const order = await prisma.$transaction(async (tx) => {
    const updatedProduct = await tx.product.updateMany({
      where: {
        id: product.id,
        stock: { gt: 0 },
      },
      data: {
        stock: { decrement: 1 },
      },
    });

    if (updatedProduct.count === 0) {
      return null;
    }

    return tx.order.create({
      data: {
        orderNumber: createOrderNumber(),
        customerId: customer.id,
        status: "PENDING",
        paymentStatus: "PENDING",
        totalCents: product.priceCents,
        shippingName: customer.name,
        shippingLine: "Endereco a confirmar",
        shippingCity: "Sao Paulo",
        shippingState: "SP",
        shippingZip: "00000-000",
        orderItems: {
          create: {
            productId: product.id,
            quantity: 1,
            unitCents: product.priceCents,
          },
        },
      },
      select: { id: true },
    });
  });

  if (!order) {
    redirect("/?checkout=unavailable#catalog");
  }

  const result = await getPaymentProvider(provider).beginCheckout(order.id);
  redirect(result.redirectUrl);
}
