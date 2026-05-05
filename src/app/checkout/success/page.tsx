import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { reconcileStripeCheckoutSession } from "@/lib/payments/stripe-provider";

type CheckoutSuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutSuccessPage({
  searchParams,
}: CheckoutSuccessPageProps) {
  const { session_id: sessionId } = await searchParams;

  if (sessionId) {
    await reconcileStripeCheckoutSession(sessionId);
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-16">
      <div className="rounded-lg border border-emerald-200 bg-white p-8 text-center shadow-sm">
        <CheckCircle2
          className="mx-auto text-emerald-600"
          size={44}
          aria-hidden="true"
        />
        <h1 className="mt-4 font-semibold text-2xl text-zinc-950">
          Pagamento confirmado
        </h1>
        <p className="mt-2 text-zinc-600">
          Seu pedido foi atualizado. Acompanhe o status na area de pedidos.
        </p>
        <Link
          href="/account/orders"
          className="mt-6 inline-flex h-11 items-center rounded-md bg-zinc-950 px-5 font-medium text-sm text-white"
        >
          Ver pedidos
        </Link>
      </div>
    </main>
  );
}
