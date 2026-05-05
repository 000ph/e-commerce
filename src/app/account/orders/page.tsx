import { PackageOpen } from "lucide-react";
import Link from "next/link";
import { OrderCard } from "@/components/orders/order-card";
import { requireCustomer } from "@/lib/auth/current-customer";
import { getOrdersForCustomer } from "@/lib/orders/queries";

export default async function OrdersPage() {
  const customer = await requireCustomer("/account/orders");
  const orders = await getOrdersForCustomer(customer.id);

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-medium text-[#b65f43] text-sm">Minha conta</p>
          <h1 className="font-semibold text-3xl text-[#20251f]">Pedidos</h1>
          <p className="mt-2 text-[#667064]">
            Acompanhe pagamentos, preparação e entrega em um só lugar.
          </p>
        </div>
        <Link
          href="/#catalog"
          className="inline-flex h-11 items-center justify-center rounded-md bg-[#173f35] px-5 font-medium text-sm text-white"
        >
          Comprar novamente
        </Link>
      </div>

      {orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-[#d7ded4] border-dashed bg-[#fffdf8] p-10 text-center">
          <PackageOpen
            className="mx-auto text-[#7b8478]"
            size={42}
            aria-hidden="true"
          />
          <h2 className="mt-4 font-semibold text-[#20251f] text-xl">
            Nenhum pedido ainda
          </h2>
          <p className="mt-2 text-[#667064]">
            Escolha um produto para criar seu primeiro pedido.
          </p>
        </div>
      )}
    </main>
  );
}
