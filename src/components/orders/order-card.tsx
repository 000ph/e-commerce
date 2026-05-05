import Image from "next/image";
import { OrderStatusTimeline } from "@/components/orders/order-status-timeline";
import type {
  OrderStatus,
  PaymentProvider,
  PaymentStatus,
} from "@/generated/prisma/enums";
import {
  formatCurrency,
  formatOrderStatus,
  formatPaymentProvider,
  formatPaymentStatus,
} from "@/lib/format";

type OrderCardProps = {
  order: {
    id: string;
    orderNumber: string | null;
    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentProvider: PaymentProvider | null;
    totalCents: number;
    currency: string;
    createdAt: Date;
    orderItems: Array<{
      quantity: number;
      unitCents: number;
      product: {
        name: string;
        imageUrl: string | null;
      };
    }>;
  };
};

export function OrderCard({ order }: OrderCardProps) {
  return (
    <article className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 border-zinc-100 border-b pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm text-zinc-500">
            {order.createdAt.toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
          <h2 className="mt-1 font-semibold text-xl text-zinc-950">
            {order.orderNumber ?? order.id}
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            {formatOrderStatus(order.status)}
          </p>
        </div>
        <div className="rounded-md bg-zinc-50 px-4 py-3 text-sm">
          <p className="font-semibold text-zinc-950">
            {formatCurrency(order.totalCents)}
          </p>
          <p className="text-zinc-500">
            {formatPaymentProvider(order.paymentProvider)} ·{" "}
            {formatPaymentStatus(order.paymentStatus)}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {order.orderItems.map((item) => (
          <div key={item.product.name} className="flex gap-3">
            <div className="size-16 overflow-hidden rounded-md bg-zinc-100">
              {item.product.imageUrl ? (
                <Image
                  src={item.product.imageUrl}
                  alt={item.product.name}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              ) : null}
            </div>
            <div>
              <p className="font-medium text-zinc-950">{item.product.name}</p>
              <p className="text-sm text-zinc-500">
                {item.quantity} unidade ·{" "}
                {formatCurrency(item.unitCents, order.currency)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5">
        <OrderStatusTimeline status={order.status} />
      </div>
    </article>
  );
}
