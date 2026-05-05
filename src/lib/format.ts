import type {
  OrderStatus,
  PaymentProvider,
  PaymentStatus,
  ProductType,
} from "@/generated/prisma/enums";

export function formatCurrency(cents: number, currency = "BRL") {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(cents / 100);
}

export function formatProductType(type: ProductType) {
  const labels: Record<ProductType, string> = {
    ACCESSORY: "Acessorios",
    APPAREL: "Vestuário",
    HOME: "Casa",
    TECH: "Tecnologia",
    WELLNESS: "Bem-estar",
  };

  return labels[type];
}

export function formatOrderStatus(status: OrderStatus) {
  const labels: Record<OrderStatus, string> = {
    PENDING: "Pedido criado",
    PAID: "Pago",
    PREPARING: "Em preparação",
    OUT_FOR_DELIVERY: "Saiu para entrega",
    DELIVERED: "Entregue",
    FULFILLED: "Feito",
    CANCELED: "Cancelado",
  };

  return labels[status];
}

export function formatPaymentStatus(status: PaymentStatus) {
  const labels: Record<PaymentStatus, string> = {
    PENDING: "Pendente",
    SUCCEEDED: "Aprovado",
    FAILED: "Falhou",
    CANCELED: "Cancelado",
  };

  return labels[status];
}

export function formatPaymentProvider(provider: PaymentProvider | null) {
  if (!provider) {
    return "Não escolhido";
  }

  const labels: Record<PaymentProvider, string> = {
    MOCK: "Simulado",
    MANUAL: "Manual",
    STRIPE: "Stripe",
  };

  return labels[provider];
}
