import type { PaymentProvider } from "@/generated/prisma/enums";
import { manualPaymentProvider } from "@/lib/payments/manual-provider";
import { mockPaymentProvider } from "@/lib/payments/mock-provider";
import { stripePaymentProvider } from "@/lib/payments/stripe-provider";

const providers = {
  MANUAL: manualPaymentProvider,
  MOCK: mockPaymentProvider,
  STRIPE: stripePaymentProvider,
} satisfies Record<PaymentProvider, typeof mockPaymentProvider>;

export function getPaymentProvider(provider: PaymentProvider) {
  return providers[provider];
}
