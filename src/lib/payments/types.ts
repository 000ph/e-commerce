import type { PaymentProvider } from "@/generated/prisma/enums";

export type CheckoutResult = {
  redirectUrl: string;
};

export type PaymentProviderModule = {
  provider: PaymentProvider;
  beginCheckout(orderId: string): Promise<CheckoutResult>;
};
