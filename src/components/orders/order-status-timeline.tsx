import type { OrderStatus } from "@/generated/prisma/enums";
import { formatOrderStatus } from "@/lib/format";

const steps: OrderStatus[] = [
  "PENDING",
  "PAID",
  "PREPARING",
  "OUT_FOR_DELIVERY",
  "FULFILLED",
];

function stepIndex(status: OrderStatus) {
  if (status === "DELIVERED") {
    return steps.indexOf("FULFILLED");
  }

  if (status === "CANCELED") {
    return -1;
  }

  return steps.indexOf(status);
}

export function OrderStatusTimeline({ status }: { status: OrderStatus }) {
  const activeIndex = stepIndex(status);

  if (status === "CANCELED") {
    return (
      <p className="rounded-md bg-rose-50 px-3 py-2 text-rose-700 text-sm">
        Pedido cancelado
      </p>
    );
  }

  return (
    <ol className="grid gap-2 sm:grid-cols-5">
      {steps.map((step, index) => {
        const isDone = index <= activeIndex;

        return (
          <li key={step} className="flex items-center gap-2 text-xs">
            <span
              className={`size-2.5 rounded-full ${
                isDone ? "bg-[#2f6f5e]" : "bg-[#d7ded4]"
              }`}
            />
            <span
              className={
                isDone ? "font-medium text-[#20251f]" : "text-[#667064]"
              }
            >
              {formatOrderStatus(step)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
