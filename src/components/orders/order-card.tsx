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
    <article className="rounded-lg border border-[#dfe5db] bg-[#fffdf8] p-5 shadow-sm">
      <div className="flex flex-col gap-4 border-[#edf1ea] border-b pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[#667064] text-sm">
            {order.createdAt.toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </p>
          <h2 className="mt-1 font-semibold text-[#20251f] text-xl">
            {order.orderNumber ?? order.id}
          </h2>
          <p className="mt-1 text-[#667064] text-sm">
            {formatOrderStatus(order.status)}
          </p>
        </div>
        <div className="rounded-md bg-[#f8faf5] px-4 py-3 text-sm">
          <p className="font-semibold text-[#20251f]">
            {formatCurrency(order.totalCents)}
          </p>
          <p className="text-[#667064]">
            {formatPaymentProvider(order.paymentProvider)} ·{" "}
            {formatPaymentStatus(order.paymentStatus)}
          </p>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {order.orderItems.map((item) => (
          <div key={item.product.name} className="flex gap-3">
            <div className="size-16 overflow-hidden rounded-md bg-[#e9efe7]">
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
              <p className="font-medium text-[#20251f]">{item.product.name}</p>
              <p className="text-[#667064] text-sm">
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
